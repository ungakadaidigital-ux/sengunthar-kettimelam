import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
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

  async requestOtp(phone: string) {
    try {
      await this.otp.requestOtp(phone);
      return { success: true, message: 'OTP sent' };
    } catch (e: any) {
      if (e.message === 'RATE_LIMITED') {
        throw new BadRequestException('Too many requests. Try again later.');
      }
      throw new BadRequestException('Failed to send OTP');
    }
  }

  async verifyOtp(phone: string, otp: string) {
    const isValid = await this.otp.verifyOtp(phone, otp);
    if (!isValid) throw new UnauthorizedException('Invalid OTP');

    let user = await this.prisma.user.findUnique({ where: { phone } });
    if (!user) {
      user = await this.prisma.user.create({
        data: { phone, phoneVerified: true },
      });
      // Automatically create DPDP consents
      await this.prisma.consentRecord.createMany({
        data: [
          { userId: user.id, consentType: 'TERMS', policyVersion: 'v1.0', granted: true, grantedAt: new Date() },
          { userId: user.id, consentType: 'PRIVACY', policyVersion: 'v1.0', granted: true, grantedAt: new Date() },
        ],
      });
    }

    if (user.status !== 'ACTIVE') throw new UnauthorizedException('Account inactive');

    const tokens = this.generateTokens(user);
    return { user: { id: user.id, phone: user.phone, role: user.role }, tokens };
  }

  private generateTokens(user: User) {
    const payload = { sub: user.id, role: user.role };
    return {
      accessToken: this.jwt.sign(payload, { secret: process.env.JWT_ACCESS_SECRET, expiresIn: '15m' }),
      refreshToken: this.jwt.sign(payload, { secret: process.env.JWT_REFRESH_SECRET, expiresIn: '30d' }),
    };
  }
}
