import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const FREE_ACTIVE_CHAT_LIMIT = 5;
const FREE_CHAT_WINDOW_DAYS = 30;

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async sendMessage(senderId: string, receiverId: string, content: string) {
    if (senderId === receiverId) {
      throw new BadRequestException('Cannot message yourself');
    }
    if (!content || content.trim() === '') {
      throw new BadRequestException('Message cannot be empty');
    }

    // 1. Verify accepted interest
    const acceptedInterest = await this.prisma.interest.findFirst({
      where: {
        OR: [
          { senderId, receiverId, status: 'ACCEPTED' },
          { senderId: receiverId, receiverId: senderId, status: 'ACCEPTED' },
        ],
      },
    });
    if (!acceptedInterest) {
      throw new BadRequestException('You can only chat with accepted interests');
    }

    // 2. Phase C: FREE male chat limit — 5 active conversations / 30 days.
    // Women and PREMIUM subscribers have no limit.
    // A "new" conversation (no recent messages with this receiver)
    // consumes a slot. Resuming / replying within an existing recent
    // conversation is always allowed.
    const hasUnlimited = await this.hasUnlimitedAccess(senderId);
    if (!hasUnlimited) {
      const since = new Date(
        Date.now() - FREE_CHAT_WINDOW_DAYS * 24 * 60 * 60 * 1000,
      );

      const existingConvo = await this.prisma.message.findFirst({
        where: {
          OR: [
            { senderId, receiverId, createdAt: { gte: since } },
            {
              senderId: receiverId,
              receiverId: senderId,
              createdAt: { gte: since },
            },
          ],
        },
        select: { id: true },
      });

      if (!existingConvo) {
        // New conversation — count active partners in the window
        const [sentRecent, receivedRecent] = await Promise.all([
          this.prisma.message.findMany({
            where: { senderId, createdAt: { gte: since } },
            select: { receiverId: true },
            distinct: ['receiverId'],
          }),
          this.prisma.message.findMany({
            where: { receiverId: senderId, createdAt: { gte: since } },
            select: { senderId: true },
            distinct: ['senderId'],
          }),
        ]);

        const activePartners = new Set<string>();
        for (const m of sentRecent) activePartners.add(m.receiverId);
        for (const m of receivedRecent) activePartners.add(m.senderId);

        if (activePartners.size >= FREE_ACTIVE_CHAT_LIMIT) {
          throw new BadRequestException(
            `Free plan allows ${FREE_ACTIVE_CHAT_LIMIT} active conversations. Upgrade to Premium for unlimited chat.`,
          );
        }
      }
    }

    // 3. Create message
    return this.prisma.message.create({
      data: { senderId, receiverId, content },
    });
  }

  async getMessages(userId: string, otherUserId: string) {
    return this.prisma.message.findMany({
      where: {
        OR: [
          { senderId: userId, receiverId: otherUserId },
          { senderId: otherUserId, receiverId: userId },
        ],
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  // Get list of people user can chat with
  async getChatContacts(userId: string) {
    const interests = await this.prisma.interest.findMany({
      where: {
        OR: [
          { senderId: userId, status: 'ACCEPTED' },
          { receiverId: userId, status: 'ACCEPTED' },
        ],
      },
      include: {
        sender: {
          include: { profile: { select: { fullName: true, photos: true } } },
        },
        receiver: {
          include: { profile: { select: { fullName: true, photos: true } } },
        },
      },
    });

    return interests.map((i) => {
      const isSender = i.senderId === userId;
      const otherUser = isSender ? i.receiver : i.sender;
      return {
        userId: otherUser.id,
        fullName: otherUser.profile?.fullName || 'Unknown',
        photo: otherUser.profile?.photos?.[0]?.url || null,
        lastMessageAt: i.updatedAt,
      };
    });
  }

  /**
   * Returns true if the user should have unlimited access
   * (women and PREMIUM subscribers).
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
