import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OtpService } from './otp.service';
import {
  GatewayService,
  SmsDeliveryError,
} from '../notifications/gateway.service';
import { RedisService } from '../redis/redis.service';

class FakeRedis {
  store = new Map<string, { value: string; expiresAt: number }>();

  async set(key: string, value: string, ttl: number) {
    this.store.set(key, { value, expiresAt: Date.now() + ttl * 1000 });
  }

  async get(key: string) {
    const item = this.store.get(key);
    if (!item) return null;
    if (item.expiresAt < Date.now()) {
      this.store.delete(key);
      return null;
    }
    return item.value;
  }

  async del(key: string) {
    this.store.delete(key);
  }

  async incr(key: string, ttl: number) {
    const item = this.store.get(key);
    const count = (item ? Number(item.value) : 0) + 1;

    if (item) {
      item.value = String(count);
    } else {
      this.store.set(key, {
        value: String(count),
        expiresAt: Date.now() + ttl * 1000,
      });
    }

    return count;
  }

  ttlMs(key: string) {
    const item = this.store.get(key);
    return item ? item.expiresAt - Date.now() : -1;
  }
}

describe('OtpService', () => {
  const phone = '+919876543210';
  const ip = '203.0.113.10';

  let redis: FakeRedis;
  let gateway: { sendSMS: jest.Mock };
  let service: OtpService;

  beforeEach(() => {
    process.env.NODE_ENV = 'test';
    process.env.OTP_HMAC_SECRET = '12345678901234567890123456789012';
    process.env.OTP_TEST_MODE = 'false';

    redis = new FakeRedis();
    gateway = { sendSMS: jest.fn().mockResolvedValue(undefined) };

    service = new OtpService(
      redis as unknown as RedisService,
      gateway as unknown as GatewayService,
    );
  });

  it('stores a hashed OTP with a 5-minute TTL', async () => {
    await service.requestOtp(phone, ip);

    const stored = await redis.get(`otp:${phone}`);
    const otp = gateway.sendSMS.mock.calls[0][2];

    expect(stored).not.toBe(otp);
    expect(stored).toMatch(/^[a-f0-9]{64}$/);
    expect(redis.ttlMs(`otp:${phone}`)).toBeLessThanOrEqual(300_000);
  });

  it('verifies a correct OTP and prevents replay', async () => {
    await service.requestOtp(phone, ip);
    const otp = gateway.sendSMS.mock.calls[0][2];

    await expect(service.verifyOtp(phone, otp, ip)).resolves.toBe(true);
    await expect(service.verifyOtp(phone, otp, ip)).resolves.toBe(false);
  });

  it('rejects invalid OTPs and locks out after repeated failures', async () => {
    await service.requestOtp(phone, ip);

    for (let i = 0; i < 5; i += 1) {
      await expect(
        service.verifyOtp(phone, '000000', ip),
      ).resolves.toBe(false);
    }

    await expect(
      service.verifyOtp(phone, '000000', ip),
    ).rejects.toThrow('LOCKED_OUT');
  });

  it('prevents new OTP requests during lockout', async () => {
    await service.requestOtp(phone, ip);

    for (let i = 0; i < 5; i += 1) {
      await service.verifyOtp(phone, '000000', ip);
    }

    await expect(service.requestOtp(phone, ip)).rejects.toThrow(
      'LOCKED_OUT',
    );
  });

  it('rate limits requests per phone', async () => {
    for (let i = 0; i < 3; i += 1) {
      await service.requestOtp(phone, ip);
    }

    await expect(service.requestOtp(phone, ip)).rejects.toThrow(
      'RATE_LIMITED',
    );
  });

  it('rate limits requests per IP', async () => {
    for (let i = 0; i < 10; i += 1) {
      await service.requestOtp(
        `+9198765432${i.toString().padStart(2, '0')}`,
        ip,
      );
    }

    await expect(service.requestOtp('+919876543299', ip)).rejects.toThrow(
      'RATE_LIMITED',
    );
  });

  it('deletes the stored OTP when SMS delivery fails', async () => {
    gateway.sendSMS.mockRejectedValue(
      new SmsDeliveryError('SMS_PROVIDER_ERROR'),
    );

    await expect(service.requestOtp(phone, ip)).rejects.toThrow(
      'SMS_PROVIDER_ERROR',
    );
    expect(await redis.get(`otp:${phone}`)).toBeNull();
  });

  it('logs OTP only when OTP_TEST_MODE is enabled outside production', async () => {
    process.env.OTP_TEST_MODE = 'true';
    const logSpy = jest
      .spyOn(Logger.prototype, 'log')
      .mockImplementation(() => undefined);

    await service.requestOtp(phone, ip);

    expect(gateway.sendSMS).not.toHaveBeenCalled();
    expect(logSpy).toHaveBeenCalledWith(
      expect.stringContaining('[OTP TEST MODE]'),
    );

    logSpy.mockRestore();
  });

  it('never logs OTP in production even if OTP_TEST_MODE is true', async () => {
    process.env.NODE_ENV = 'production';
    process.env.OTP_TEST_MODE = 'true';
    process.env.OTP_HMAC_SECRET = '12345678901234567890123456789012';

    const logSpy = jest
      .spyOn(Logger.prototype, 'log')
      .mockImplementation(() => undefined);

    await service.requestOtp(phone, ip);

    expect(logSpy).not.toHaveBeenCalledWith(
      expect.stringContaining('[OTP TEST MODE]'),
    );

    logSpy.mockRestore();
  });

  it('fails startup in production when OTP_HMAC_SECRET is missing', () => {
    process.env.NODE_ENV = 'production';
    delete process.env.OTP_HMAC_SECRET;

    expect(() => service.onModuleInit()).toThrow('OTP_HMAC_SECRET');
  });
});

describe('GatewayService', () => {
  it('does not require MSG91 credentials at startup', () => {
    process.env.NODE_ENV = 'production';

    const config = {
      get: jest.fn().mockReturnValue(undefined),
    } as unknown as ConfigService;

    expect(() => new GatewayService(config)).not.toThrow();
  });

  it('throws SMS_NOT_CONFIGURED when MSG91 credentials are missing', async () => {
    process.env.NODE_ENV = 'production';

    const config = {
      get: jest.fn().mockReturnValue(undefined),
    } as unknown as ConfigService;

    const gateway = new GatewayService(config);

    await expect(
      gateway.sendSMS('+919876543210', 'Your OTP is 123456', '123456'),
    ).rejects.toThrow('SMS_NOT_CONFIGURED');
  });
});
