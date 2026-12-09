import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class InterestsService {
  constructor(private prisma: PrismaService) {}

  async sendInterest(senderId: string, receiverId: string) {
    if (senderId === receiverId) throw new BadRequestException('Cannot send interest to yourself');

    const existing = await this.prisma.interest.findUnique({
      where: { senderId_receiverId: { senderId, receiverId } },
    });
    if (existing) throw new BadRequestException('Interest already sent');

    return this.prisma.interest.create({
      data: { senderId, receiverId, status: 'PENDING' },
    });
  }

  async respondToInterest(interestId: string, receiverId: string, status: 'ACCEPTED' | 'DECLINED') {
    const interest = await this.prisma.interest.findUnique({ where: { id: interestId } });
    if (!interest) throw new NotFoundException('Interest not found');
    if (interest.receiverId !== receiverId) throw new BadRequestException('Not authorized');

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
}
