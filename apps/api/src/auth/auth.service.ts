import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { OtpService } from './otp.service';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private otp: OtpService,
  ) {}

  async requestOtp(phone: string, ip?: string) {
    try {
      await this.otp.requestOtp(phone, ip);
      return { success: true, message: 'OTP sent' };
    } catch (e: any) {
      if (e.message === 'RATE_LIMITED') {
        throw new BadRequestException('Too many requests. Try again later.');
      }

      if (e.message === 'LOCKED_OUT') {
        throw new HttpException(
          'Too many attempts. Try again later.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }

      if (
        e.message === 'SMS_NOT_CONFIGURED' ||
        e.message === 'SMS_PROVIDER_REJECTED' ||
        e.message === 'SMS_PROVIDER_ERROR'
      ) {
        throw new ServiceUnavailableException(
          'Unable to send OTP. Please try again later.',
        );
      }

      throw new ServiceUnavailableException('Failed to send OTP');
    }
  }

  async verifyOtp(phone: string, otp: string, ip?: string) {
    let isValid: boolean;

    try {
      isValid = await this.otp.verifyOtp(phone, otp, ip);
    } catch (e: any) {
      if (e.message === 'RATE_LIMITED' || e.message === 'LOCKED_OUT') {
        throw new HttpException(
          'Too many attempts. Try again later.',
          HttpStatus.TOO_MANY_REQUESTS,
        );
      }
      throw e;
    }

    if (!isValid) {
      throw new UnauthorizedException('Invalid OTP');
    }

    let user = await this.prisma.user.findUnique({ where: { phone } });

    if (!user) {
      user = await this.prisma.user.create({
        data: { phone, phoneVerified: true },
      });

      // Existing DPDP consent behavior preserved exactly.
      await this.prisma.consentRecord.createMany({
        data: [
          {
            userId: user.id,
            consentType: 'TERMS',
            policyVersion: 'v1.0',
            granted: true,
            grantedAt: new Date(),
          },
          {
            userId: user.id,
            consentType: 'PRIVACY',
            policyVersion: 'v1.0',
            granted: true,
            grantedAt: new Date(),
          },
        ],
      });
    }

    if (user.status !== 'ACTIVE') {
      throw new UnauthorizedException('Account inactive');
    }

    const tokens = this.generateTokens(user);

    return {
      user: { id: user.id, phone: user.phone, role: user.role },
      tokens,
    };
  }

  private generateTokens(user: User) {
    const payload = { sub: user.id, role: user.role };

    return {
      accessToken: this.jwt.sign(payload, {
        secret: process.env.JWT_ACCESS_SECRET,
        expiresIn: '15m',
      }),
      refreshToken: this.jwt.sign(payload, {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: '30d',
      }),
    };
  }
}
