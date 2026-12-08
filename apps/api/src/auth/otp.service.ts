import { Injectable, Logger } from '@nestjs/common';
import { randomInt } from 'crypto';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class OtpService {
  private readonly logger = new Logger(OtpService.name);
  constructor(private redis: RedisService) {}

  async requestOtp(phone: string) {
    const rateKey = `otp_rate:${phone}`;
    const count = await this.redis.incr(rateKey, 600);
    if (count > 3) throw new Error('RATE_LIMITED');

    const otp = String(randomInt(100000, 999999));
    await this.redis.set(`otp:${phone}`, otp, 300); // 5 mins TTL
    this.logger.log(`[DEV SMS] OTP for ${phone} is ${otp}`);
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
