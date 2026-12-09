import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PhotosService {
  constructor(private prisma: PrismaService) {}

  // புதிய புகைப்படத்தைச் சேர்த்தல்
  async addPhoto(userId: string, url: string, privacy: 'PUBLIC' | 'PROTECTED' | 'PRIVATE') {
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException('Profile not found');

    return this.prisma.photo.create({
      data: { profileId: profile.id, url, privacy },
    });
  }

  // புகைப்படத்தைப் பார்ப்பதற்கான அனுமதி சரிபார்ப்பு
  async getProfilePhotos(profileId: string, viewerId: string) {
    const photos = await this.prisma.photo.findMany({ where: { profileId } });

    // கோரிக்கை விடுத்தவர் இந்தப் ப்ரொஃபைலின் உரிமையாளரா?
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { id: profileId } });
    const isOwner = profile?.userId === viewerId;

    // இருவருக்கும் இடையே Interest Accept ஆகியுள்ளதா?
    const acceptedInterest = await this.prisma.interest.findFirst({
      where: {
        OR: [
          { senderId: viewerId, receiverId: profile?.userId, status: 'ACCEPTED' },
          { senderId: profile?.userId, receiverId: viewerId, status: 'ACCEPTED' },
        ],
      },
    });

    return photos.filter((photo) => {
      if (isOwner) return true; // Owner-க்கு எல்லாமே தெரியும்
      if (photo.privacy === 'PUBLIC') return true;
      if (photo.privacy === 'PROTECTED' && acceptedInterest) return true;
      return false; // PRIVATE எனில் யாருக்கும் தெரியாது
    });
  }
}
