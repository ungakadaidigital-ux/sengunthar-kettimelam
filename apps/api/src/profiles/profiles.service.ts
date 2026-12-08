import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProfileDto } from './dto/create-profile.dto';

@Injectable()
export class ProfilesService {
  constructor(private prisma: PrismaService) {}

  async getMyProfile(userId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { userId },
      include: { familyDetails: true, horoscopeDetails: true, photos: true },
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
          userId,
          fullName: dto.fullName,
          gender: dto.gender,
          dob: new Date(dto.dob),
          heightCm: dto.heightCm,
          maritalStatus: dto.maritalStatus,
          highestEducation: dto.highestEducation,
          occupation: dto.occupation,
          aboutMe: dto.aboutMe,
        },
      });

      // DPDP: Record explicit consent for photo sharing
      if (dto.allowPhotoSharing) {
        await tx.consentRecord.create({
          data: { userId, consentType: 'PHOTO_SHARING', policyVersion: 'v1.0', granted: true, grantedAt: new Date() },
        });
      }

      return profile;
    });
  }
}
