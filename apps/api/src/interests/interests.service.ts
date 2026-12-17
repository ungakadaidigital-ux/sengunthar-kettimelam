import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const FREE_MONTHLY_INTEREST_LIMIT = 10;
const FREE_INTEREST_WINDOW_DAYS = 30;

@Injectable()
export class InterestsService {
  constructor(private prisma: PrismaService) {}

  async sendInterest(senderId: string, receiverId: string) {
    if (senderId === receiverId) {
      throw new BadRequestException('Cannot send interest to yourself');
    }

    const existing = await this.prisma.interest.findUnique({
      where: { senderId_receiverId: { senderId, receiverId } },
    });
    if (existing) throw new BadRequestException('Interest already sent');

    // Phase C: FREE male users limited to 10 interests per 30 days.
    // Women and PREMIUM subscribers have no limit.
    const hasUnlimited = await this.hasUnlimitedAccess(senderId);
    if (!hasUnlimited) {
      const since = new Date(
        Date.now() - FREE_INTEREST_WINDOW_DAYS * 24 * 60 * 60 * 1000,
      );
      const monthlyCount = await this.prisma.interest.count({
        where: {
          senderId,
          createdAt: { gte: since },
        },
      });
      if (monthlyCount >= FREE_MONTHLY_INTEREST_LIMIT) {
        throw new BadRequestException(
          `Free plan allows ${FREE_MONTHLY_INTEREST_LIMIT} interests per ${FREE_INTEREST_WINDOW_DAYS} days. Upgrade to Premium for unlimited interests.`,
        );
      }
    }

    return this.prisma.interest.create({
      data: { senderId, receiverId, status: 'PENDING' },
    });
  }

  async respondToInterest(
    interestId: string,
    receiverId: string,
    status: 'ACCEPTED' | 'DECLINED',
  ) {
    const interest = await this.prisma.interest.findUnique({
      where: { id: interestId },
    });
    if (!interest) throw new NotFoundException('Interest not found');
    if (interest.receiverId !== receiverId) {
      throw new BadRequestException('Not authorized');
    }

    return this.prisma.interest.update({
      where: { id: interestId },
      data: { status },
    });
  }

  async getMyInterests(userId: string) {
    const [sent, received] = await Promise.all([
      this.prisma.interest.findMany({
        where: { senderId: userId },
        include: { receiver: { include: { profile: true } } },
      }),
      this.prisma.interest.findMany({
        where: { receiverId: userId },
        include: { sender: { include: { profile: true } } },
      }),
    ]);
    return { sent, received };
  }

  /**
   * Returns true if the user should have unlimited access
   * (women and PREMIUM subscribers).
   *
   * Note: this does NOT perform lazy backfill for WOMEN_FREE
   * subscriptions — the gender check covers women regardless of
   * whether a subscription row exists yet. Lazy backfill is
   * handled by ProfilesService on profile view.
   */
  private async hasUnlimitedAccess(userId: string): Promise<boolean> {
    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { userId },
      select: { gender: true },
    });
    if (profile?.gender === 'FEMALE') return true;

    const sub = await this.prisma.subscription.findFirst({
      where: {
        userId,
        status: 'ACTIVE',
        OR: [
          { currentPeriodEnd: { gt: new Date() } },
          { currentPeriodEnd: null },
        ],
      },
      select: { id: true },
    });
    return !!sub;
  }
}
