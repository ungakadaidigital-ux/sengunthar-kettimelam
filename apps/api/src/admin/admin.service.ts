import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async getPendingVerifications() {
    return this.prisma.profileVerification.findMany({
      where: { status: 'PENDING' },
      include: { profile: { select: { fullName: true } } },
      orderBy: { createdAt: 'asc' },
    });
  }

  async verifyProfile(verificationId: string, status: 'VERIFIED' | 'REJECTED', adminId: string) {
    const verification = await this.prisma.profileVerification.findUnique({
      where: { id: verificationId },
    });
    if (!verification) throw new NotFoundException('Verification request not found');

    return this.prisma.profileVerification.update({
      where: { id: verificationId },
      data: { status, verifiedAt: new Date(), verifiedBy: adminId },
    });
  }
}
