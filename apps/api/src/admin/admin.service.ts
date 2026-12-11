import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';

@Injectable()
export class AdminService {
  constructor(
    private prisma: PrismaService,
    private notifications: NotificationsService,
  ) {}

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
      include: { profile: true }
    });
    if (!verification) throw new NotFoundException('Verification request not found');

    const updated = await this.prisma.profileVerification.update({
      where: { id: verificationId },
      data: { status, verifiedAt: new Date(), verifiedBy: adminId },
    });

    // Trigger Notification
    const title = status === 'VERIFIED' ? 'Profile Verified' : 'Verification Rejected';
    const message = status === 'VERIFIED' 
      ? 'Congratulations! Your profile is now verified. You can now get more matches.'
      : 'Your ID verification was rejected. Please upload a clear document and try again.';
    
    await this.notifications.create(verification.profile.userId, 'VERIFICATION_UPDATE', title, message);

    return updated;
  }

  async getReports() {
    return this.prisma.report.findMany({
      where: { status: 'OPEN' },
      include: {
        reporter: { select: { email: true, phone: true } },
        resolver: { select: { email: true, phone: true } }
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async resolveReport(reportId: string, status: 'RESOLVED' | 'DISMISSED', adminId: string) {
    return this.prisma.report.update({
      where: { id: reportId },
      data: { status, resolvedBy: adminId, resolvedAt: new Date() },
    });
  }
}
