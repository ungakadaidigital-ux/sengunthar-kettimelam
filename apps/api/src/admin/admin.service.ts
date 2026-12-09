import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  // 1. Verify Profile (Aadhaar/PAN)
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

  // 2. Get all pending verifications
  async getPendingVerifications() {
    return this.prisma.profileVerification.findMany({
      where: { status: 'PENDING' },
      include: { profile: { select: { fullName: true } } },
      orderBy: { createdAt: 'asc' },
    });
  }

  // 3. Resolve Reports (Fake Profile, Harassment)
  async resolveReport(reportId: string, status: 'RESOLVED' | 'DISMISSED', adminId: string) {
    return this.prisma.report.update({
      where: { id: reportId },
      data: { status, resolvedBy: adminId, resolvedAt: new Date() },
    });
  }
}
