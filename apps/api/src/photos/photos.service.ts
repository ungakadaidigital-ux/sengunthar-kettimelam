import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PhotosService {
  constructor(private prisma: PrismaService) {}

  async addPhoto(userId: string, url: string, privacy: 'PUBLIC' | 'PROTECTED' | 'PRIVATE') {
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException('Profile not found');

    return this.prisma.photo.create({
      data: { profileId: profile.id, url, privacy },
    });
  }

  async deletePhoto(userId: string, photoId: string) {
    const photo = await this.prisma.photo.findUnique({
      where: { id: photoId },
      include: { profile: true },
    });
    if (!photo) throw new NotFoundException('Photo not found');
    if (photo.profile.userId !== userId) throw new ForbiddenException('Unauthorized');

    return this.prisma.photo.delete({ where: { id: photoId } });
  }

  async updatePhotoPrivacy(userId: string, photoId: string, privacy: 'PUBLIC' | 'PROTECTED' | 'PRIVATE') {
    const photo = await this.prisma.photo.findUnique({
      where: { id: photoId },
      include: { profile: true },
    });
    if (!photo) throw new NotFoundException('Photo not found');
    if (photo.profile.userId !== userId) throw new ForbiddenException('Unauthorized');

    return this.prisma.photo.update({
      where: { id: photoId },
      data: { privacy },
    });
  }

  async getProfilePhotos(profileId: string, viewerId: string) {
    const photos = await this.prisma.photo.findMany({ where: { profileId } });
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { id: profileId } });
    const isOwner = profile?.userId === viewerId;

    const acceptedInterest = await this.prisma.interest.findFirst({
      where: {
        OR: [
          { senderId: viewerId, receiverId: profile?.userId, status: 'ACCEPTED' },
          { senderId: profile?.userId, receiverId: viewerId, status: 'ACCEPTED' },
        ],
      },
    });

    return photos.filter((photo) => {
      if (isOwner) return true;
      if (photo.privacy === 'PUBLIC') return true;
      if (photo.privacy === 'PROTECTED' && acceptedInterest) return true;
      return false;
    });
  }

  async getMyPhotos(userId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { userId } });
    if (!profile) return [];
    
    return this.prisma.photo.findMany({ 
      where: { profileId: profile.id },
      orderBy: { createdAt: 'desc' }
    });
  }
}
