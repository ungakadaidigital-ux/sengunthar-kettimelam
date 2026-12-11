import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { GatewayService } from './gateway.service';

@Injectable()
export class NotificationsService {
  constructor(
    private prisma: PrismaService,
    private gateway: GatewayService,
  ) {}

  async create(userId: string, type: string, title: string, message: string) {
    // 1. Save to Database (In-App Notification)
    const notif = await this.prisma.notification.create({
      data: { userId, type, title, message },
    });

    // 2. Send Email/SMS based on type
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (user) {
      if (type === 'VERIFICATION_APPROVED' && user.email) {
        await this.gateway.sendEmail(user.email, title, `<p>${message}</p>`);
      }
      if (user.phone && type === 'MATCH_ALERT') {
        await this.gateway.sendSMS(user.phone, message);
      }
    }

    return notif;
  }

  async getMyNotifications(userId: string) {
    return this.prisma.notification.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
  }

  async markAsRead(userId: string, notificationId: string) {
    return this.prisma.notification.updateMany({
      where: { id: notificationId, userId },
      data: { isRead: true },
    });
  }

  async markAllAsRead(userId: string) {
    return this.prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });
  }
}
