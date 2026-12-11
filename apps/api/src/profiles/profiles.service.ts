import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProfileDto, SearchProfileDto, UpdatePreferenceDto } from './dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProfilesService {
  constructor(private prisma: PrismaService) {}

  async getMyProfile(userId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { userId },
      include: { familyDetails: true, horoscopeDetails: true, photos: true, partnerPreference: true },
    });
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async createProfile(userId: string, dto: CreateProfileDto) {
    const existing = await this.prisma.matrimonyProfile.findUnique({ where: { userId } });
    if (existing) throw new ConflictException('Profile already exists');

    return this.prisma.$transaction(async (tx) => {
      const profile = await tx.matrimonyProfile.create({
        data: {
          userId, fullName: dto.fullName, gender: dto.gender,
          dob: new Date(dto.dob), heightCm: dto.heightCm,
          maritalStatus: dto.maritalStatus, highestEducation: dto.highestEducation,
          occupation: dto.occupation, aboutMe: dto.aboutMe,
        },
      });

      if (dto.allowPhotoSharing) {
        await tx.consentRecord.create({
          data: { userId, consentType: 'PHOTO_SHARING', policyVersion: 'v1.0', granted: true, grantedAt: new Date() },
        });
      }
      return profile;
    });
  }

  async searchProfiles(userId: string, dto: SearchProfileDto) {
    const { gender, ageMin, ageMax, location, education, occupation, maritalStatus, page = 1, pageSize = 10 } = dto;
    
    const where: Prisma.MatrimonyProfileWhereInput = {
      userId: { not: userId },
      gender: gender ? gender : undefined,
      maritalStatus: maritalStatus ? maritalStatus : undefined,
      workLocation: location ? { contains: location, mode: 'insensitive' } : undefined,
      highestEducation: education ? { contains: education, mode: 'insensitive' } : undefined,
      occupation: occupation ? { contains: occupation, mode: 'insensitive' } : undefined,
    };

    if (ageMin || ageMax) {
      const today = new Date();
      const minDate = new Date(today.getFullYear() - (ageMax || 70), today.getMonth(), today.getDate());
      const maxDate = new Date(today.getFullYear() - (ageMin || 18), today.getMonth(), today.getDate());
      where.dob = { gte: minDate, lte: maxDate };
    }

    const [items, total] = await Promise.all([
      this.prisma.matrimonyProfile.findMany({
        where, skip: (page - 1) * pageSize, take: pageSize, orderBy: { createdAt: 'desc' },
        include: { photos: { where: { isPrimary: true }, select: { url: true, privacy: true } } },
      }),
      this.prisma.matrimonyProfile.count({ where }),
    ]);

    return { items, total, page, pageSize, hasNextPage: page * pageSize < total };
  }

  async getProfileById(profileId: string, viewerId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { id: profileId },
      include: { familyDetails: true, horoscopeDetails: true, photos: true, user: { select: { email: true, phone: true } } }
    });

    if (!profile) throw new NotFoundException('Profile not found');

    const isOwner = profile.userId === viewerId;
    const acceptedInterest = await this.prisma.interest.findFirst({
      where: {
        OR: [
          { senderId: viewerId, receiverId: profile.userId, status: 'ACCEPTED' },
          { senderId: profile.userId, receiverId: viewerId, status: 'ACCEPTED' },
        ],
      },
    });

    const visiblePhotos = profile.photos.filter(photo => {
      if (isOwner) return true;
      if (photo.privacy === 'PUBLIC') return true;
      if (photo.privacy === 'PROTECTED' && acceptedInterest) return true;
      return false;
    });

    const activeSub = await this.prisma.subscription.findFirst({
      where: { userId: viewerId, status: 'ACTIVE', currentPeriodEnd: { gt: new Date() } }
    });

    const showContact = isOwner || !!acceptedInterest || !!activeSub;
    const contactDetails = showContact ? profile.user : null;

    return { ...profile, photos: visiblePhotos, user: contactDetails };
  }

  async getPublicProfileById(profileId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { id: profileId },
      select: { fullName: true, gender: true, city: true, occupation: true, highestEducation: true, maritalStatus: true }
    });
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async getPreferences(userId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException('Profile not found');
    
    let pref = await this.prisma.partnerPreference.findUnique({ where: { profileId: profile.id } });
    if (!pref) {
      // Create default if not exists
      pref = await this.prisma.partnerPreference.create({ data: { profileId: profile.id } });
    }
    return pref;
  }

  async updatePreferences(userId: string, dto: UpdatePreferenceDto) {
    const profile = await this.prisma.matrimonyProfile.findUnique({ where: { userId } });
    if (!profile) throw new NotFoundException('Profile not found');

    return this.prisma.partnerPreference.upsert({
      where: { profileId: profile.id },
      update: dto,
      create: { profileId: profile.id, ...dto },
    });
  }
}
