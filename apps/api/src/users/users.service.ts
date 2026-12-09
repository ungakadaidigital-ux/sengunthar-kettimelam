import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // DPDP Right to Erasure (Account Deletion)
  async deleteAccount(userId: string) {
    return this.prisma.$transaction(async (tx) => {
      // 1. Soft delete user
      await tx.user.update({
        where: { id: userId },
        data: { status: 'DELETED', deletedAt: new Date() },
      });

      // 2. Scrub PII from Profile (Photos, Names, etc.)
      const profile = await tx.matrimonyProfile.findUnique({ where: { userId } });
      if (profile) {
        await tx.matrimonyProfile.update({
          where: { userId },
          data: {
            fullName: '[Deleted User]',
            aboutMe: null,
            occupation: null,
            companyName: null,
          },
        });

        // 3. Delete Photos
        await tx.photo.deleteMany({ where: { profileId: profile.id } });
      }

      // 4. Terminate Subscriptions
      await tx.subscription.updateMany({
        where: { userId, status: 'ACTIVE' },
        data: { status: 'CANCELLED' },
      });

      return { success: true, message: 'Account scheduled for permanent deletion.' };
    });
  }
}
