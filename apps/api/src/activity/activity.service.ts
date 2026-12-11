import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ActivityService {
  constructor(private prisma: PrismaService) {}

  async saveProfile(userId: string, profileId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { id: profileId } });
    if (!profile) throw new BadRequestException('Profile not found');
    if (profile.userId === userId) throw new BadRequestException('Cannot save your own profile');

    return this.prisma.savedProfile.upsert({
      where: { userId_profileId: { userId, profileId } },
      update: {},
      create: { userId, profileId },
    });
  }

  async unsaveProfile(userId: string, profileId: string) {
    return this.prisma.savedProfile.deleteMany({
      where: { userId, profileId },
    });
  }

  async getSavedProfiles(userId: string) {
    return this.prisma.savedProfile.findMany({
      where: { userId },
      include: { profile: { include: { photos: { where: { isPrimary: true } } } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async recordView(userId: string, profileId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { id: profileId } });
    if (!profile) return;
    if (profile.userId === userId) return; // Don't record own profile view

    return this.prisma.recentlyViewed.upsert({
      where: { userId_profileId: { userId, profileId } },
      update: { viewedAt: new Date() },
      create: { userId, profileId },
    });
  }

  async getRecentlyViewed(userId: string) {
    return this.prisma.recentlyViewed.findMany({
      where: { userId },
      include: { profile: { include: { photos: { where: { isPrimary: true } } } } },
      orderBy: { viewedAt: 'desc' },
      take: 20, // Limit to last 20
    });
  }
}
