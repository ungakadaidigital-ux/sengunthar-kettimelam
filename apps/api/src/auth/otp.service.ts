import { Injectable, Logger } from '@nestjs/common';
import { randomInt } from 'crypto';
import { RedisService } from '../redis/redis.service';
import { GatewayService } from '../notifications/gateway.service';

@Injectable()
export class OtpService {
  private readonly logger = new Logger(OtpService.name);
  constructor(
    private redis: RedisService,
    private gateway: GatewayService,
  ) {}

  async requestOtp(phone: string) {
    const rateKey = `otp_rate:${phone}`;
    const count = await this.redis.incr(rateKey, 600);
    if (count > 3) throw new Error('RATE_LIMITED');

    const otp = String(randomInt(100000, 999999));
    await this.redis.set(`otp:${phone}`, otp, 300);
    
    // Send via Gateway (MSG91)
    await this.gateway.sendSMS(phone, `Your Sengunthar Kettimelam OTP is ${otp}. Valid for 5 minutes.`);
  }

  async verifyOtp(phone: string, otp: string): Promise<boolean> {
    const stored = await this.redis.get(`otp:${phone}`);
    if (stored === otp) {
      await this.redis.del(`otp:${phone}`);
      return true;
    }
    return false;
  }
}
