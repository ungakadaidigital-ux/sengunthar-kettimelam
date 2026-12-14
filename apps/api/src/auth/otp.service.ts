import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { createHmac, randomInt, timingSafeEqual } from 'crypto';
import { RedisService } from '../redis/redis.service';
import { GatewayService, maskPhone } from '../notifications/gateway.service';

const OTP_TTL_SECONDS = 300;
const OTP_REQUEST_WINDOW_SECONDS = 600;
const OTP_REQUEST_MAX_PER_PHONE = 3;
const OTP_REQUEST_MAX_PER_IP = 10;
const OTP_VERIFY_WINDOW_SECONDS = 600;
const OTP_VERIFY_MAX_PER_PHONE = 5;
const OTP_VERIFY_MAX_PER_IP = 20;
const OTP_LOCKOUT_SECONDS = 900;

@Injectable()
export class OtpService implements OnModuleInit {
  private readonly logger = new Logger(OtpService.name);

  constructor(
    private redis: RedisService,
    private gateway: GatewayService,
  ) {}

  onModuleInit(): void {
    if (process.env.NODE_ENV !== 'production') return;

    const secret = process.env.OTP_HMAC_SECRET;
    if (!secret || secret.length < 32) {
      throw new Error(
        'OTP_HMAC_SECRET must be set and at least 32 characters in production',
      );
    }
  }

  async requestOtp(phone: string, ip?: string): Promise<void> {
    const clientIp = ip || 'unknown';
    const isProduction = process.env.NODE_ENV === 'production';

    const lockoutKey = `otp_lockout:${phone}`;
    if (await this.redis.get(lockoutKey)) {
      throw new Error('LOCKED_OUT');
    }

    await this.incrementAndEnforce(
      `otp_ip_req:${clientIp}`,
      OTP_REQUEST_MAX_PER_IP,
      OTP_REQUEST_WINDOW_SECONDS,
    );

    const rateKey = `otp_rate:${phone}`;
    const count = await this.redis.incr(rateKey, OTP_REQUEST_WINDOW_SECONDS);

    if (count > OTP_REQUEST_MAX_PER_PHONE) {
      throw new Error('RATE_LIMITED');
    }

    const otp = String(randomInt(100000, 999999));
    const hashed = this.hashOtp(phone, otp);
    const otpKey = `otp:${phone}`;

    await this.redis.set(otpKey, hashed, OTP_TTL_SECONDS);

    if (!isProduction && process.env.OTP_TEST_MODE === 'true') {
      this.logger.log(
        `[OTP TEST MODE] phone=${maskPhone(phone)} otp=${otp}`,
      );
      return;
    }

    try {
      await this.gateway.sendSMS(
        phone,
        `Your Sengunthar Kettimelam OTP is ${otp}. Valid for 5 minutes.`,
        otp,
      );
    } catch (err) {
      await this.redis.del(otpKey);
      throw err;
    }
  }

  async verifyOtp(phone: string, otp: string, ip?: string): Promise<boolean> {
    const clientIp = ip || 'unknown';

    const lockoutKey = `otp_lockout:${phone}`;
    if (await this.redis.get(lockoutKey)) {
      throw new Error('LOCKED_OUT');
    }

    await this.incrementAndEnforce(
      `otp_ip_verify:${clientIp}`,
      OTP_VERIFY_MAX_PER_IP,
      OTP_VERIFY_WINDOW_SECONDS,
    );

    const otpKey = `otp:${phone}`;
    const stored = await this.redis.get(otpKey);
    const computed = this.hashOtp(phone, otp);
    const isValid = stored !== null && this.safeEqual(stored, computed);

    if (isValid) {
      await Promise.all([
        this.redis.del(otpKey),
        this.redis.del(`otp_verify_attempts:${phone}`),
        this.redis.del(lockoutKey),
      ]);
      return true;
    }

    const attemptsKey = `otp_verify_attempts:${phone}`;
    const attempts = await this.redis.incr(
      attemptsKey,
      OTP_VERIFY_WINDOW_SECONDS,
    );

    if (attempts >= OTP_VERIFY_MAX_PER_PHONE) {
      await this.redis.set(lockoutKey, '1', OTP_LOCKOUT_SECONDS);
      await this.redis.del(otpKey);
    }

    return false;
  }

  private async incrementAndEnforce(
    key: string,
    max: number,
    ttlSeconds: number,
  ): Promise<void> {
    const count = await this.redis.incr(key, ttlSeconds);
    if (count > max) {
      throw new Error('RATE_LIMITED');
    }
  }

  private hashOtp(phone: string, otp: string): string {
    const secret = this.getHmacSecret();
    return createHmac('sha256', secret)
      .update(`${phone}:${otp}`)
      .digest('hex');
  }

  private getHmacSecret(): string {
    const secret = process.env.OTP_HMAC_SECRET;
    if (secret && secret.length >= 32) return secret;

    if (process.env.NODE_ENV === 'production') {
      throw new Error(
        'OTP_HMAC_SECRET must be set and at least 32 characters in production',
      );
    }

    return 'dev-only-otp-hmac-secret-change-me-32chars';
  }

  private safeEqual(a: string, b: string): boolean {
    const bufA = Buffer.from(a, 'hex');
    const bufB = Buffer.from(b, 'hex');
    if (bufA.length !== bufB.length) return false;
    return timingSafeEqual(bufA, bufB);
  }
}
