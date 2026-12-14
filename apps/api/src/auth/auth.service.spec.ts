import { Test, TestingModule } from '@nestjs/testing';
import {
  BadRequestException,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { OtpService } from './otp.service';
import { PrismaService } from '../prisma/prisma.service';

describe('AuthService', () => {
  let service: AuthService;
  let otpService: { verifyOtp: jest.Mock; requestOtp: jest.Mock };
  let prisma: {
    user: { findUnique: jest.Mock; create: jest.Mock };
    consentRecord: { createMany: jest.Mock };
  };
  let jwt: { sign: jest.Mock };

  beforeEach(async () => {
    otpService = {
      verifyOtp: jest.fn(),
      requestOtp: jest.fn(),
    };
    prisma = {
      user: {
        findUnique: jest.fn(),
        create: jest.fn(),
      },
      consentRecord: {
        createMany: jest.fn(),
      },
    };
    jwt = { sign: jest.fn().mockReturnValue('mock-token') };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: PrismaService, useValue: prisma },
        { provide: JwtService, useValue: jwt },
        { provide: OtpService, useValue: otpService },
      ],
    }).compile();

    service = module.get(AuthService);
  });

  it('throws UnauthorizedException for invalid OTP', async () => {
    otpService.verifyOtp.mockResolvedValue(false);
    await expect(
      service.verifyOtp('+919876543210', '123456'),
    ).rejects.toThrow(UnauthorizedException);
  });

  it('returns 503 when SMS is not configured', async () => {
    otpService.requestOtp.mockRejectedValue(
      new Error('SMS_NOT_CONFIGURED'),
    );
    await expect(
      service.requestOtp('+919876543210', '203.0.113.10'),
    ).rejects.toThrow(ServiceUnavailableException);
  });

  it('preserves rate-limit 400 behavior for OTP requests', async () => {
    otpService.requestOtp.mockRejectedValue(new Error('RATE_LIMITED'));
    await expect(
      service.requestOtp('+919876543210', '203.0.113.10'),
    ).rejects.toThrow(BadRequestException);
  });

  it('preserves TERMS and PRIVACY consent creation for new users', async () => {
    otpService.verifyOtp.mockResolvedValue(true);
    prisma.user.findUnique.mockResolvedValue(null);
    prisma.user.create.mockResolvedValue({
      id: 'user-1',
      phone: '+919876543210',
      role: 'USER',
      status: 'ACTIVE',
    });

    await service.verifyOtp('+919876543210', '123456', '203.0.113.10');

    expect(prisma.consentRecord.createMany).toHaveBeenCalledWith({
      data: [
        expect.objectContaining({
          userId: 'user-1',
          consentType: 'TERMS',
          granted: true,
        }),
        expect.objectContaining({
          userId: 'user-1',
          consentType: 'PRIVACY',
          granted: true,
        }),
      ],
    });
  });

  it('does not recreate consents for an existing user', async () => {
    otpService.verifyOtp.mockResolvedValue(true);
    prisma.user.findUnique.mockResolvedValue({
      id: 'user-1',
      phone: '+919876543210',
      role: 'USER',
      status: 'ACTIVE',
    });

    await service.verifyOtp('+919876543210', '123456', '203.0.113.10');

    expect(prisma.consentRecord.createMany).not.toHaveBeenCalled();
  });
});
