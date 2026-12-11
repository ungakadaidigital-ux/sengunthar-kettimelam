import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async sendMessage(senderId: string, receiverId: string, content: string) {
    if (senderId === receiverId) throw new BadRequestException('Cannot message yourself');
    if (!content || content.trim() === '') throw new BadRequestException('Message cannot be empty');

    // 1. Verify that they have an ACCEPTED interest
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

    // 2. Create message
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
        sender: { include: { profile: { select: { fullName: true, photos: true } } } },
        receiver: { include: { profile: { select: { fullName: true, photos: true } } } },
      },
    });

    return interests.map(i => {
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
}
