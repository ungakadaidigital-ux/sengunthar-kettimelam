import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class VerificationService {
  constructor(private prisma: PrismaService) {}

  async getMyVerification(userId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { userId } });
    if (!profile) return null;

    return this.prisma.profileVerification.findFirst({
      where: { profileId: profile.id },
      orderBy: { createdAt: 'desc' },
    });
  }

  async submitVerification(userId: string, idType: string, idNumber: string, documentUrl: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { userId } });
    if (!profile) throw new BadRequestException('Profile not found');

    // Check if there's already a pending verification
    const existing = await this.prisma.profileVerification.findFirst({
      where: { profileId: profile.id, status: 'PENDING' },
    });
    if (existing) throw new BadRequestException('A verification request is already pending');

    return this.prisma.profileVerification.create({
      data: { profileId: profile.id, idType, idNumber, documentUrl, status: 'PENDING' },
    });
  }
}
