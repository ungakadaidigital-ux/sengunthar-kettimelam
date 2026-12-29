import {
  Injectable,
  NotFoundException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import {
  CreateProfileDto,
  SearchProfileDto,
  UpdatePreferenceDto,
  UpdateProfileDto,
} from './dto';
import { PlanInterval, Prisma, SubscriptionStatus } from '@prisma/client';

const WOMEN_FREE_PLAN_NAME = 'WOMEN_FREE';

@Injectable()
export class ProfilesService {
  private readonly logger = new Logger(ProfilesService.name);

  constructor(private prisma: PrismaService) {}

  async getMyProfile(userId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { userId },
      include: {
        familyDetails: true,
        horoscopeDetails: true,
        photos: true,
        partnerPreference: true,
        verification: true,
      },
    });
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async createProfile(userId: string, dto: CreateProfileDto) {
    const existing = await this.prisma.matrimonyProfile.findUnique({
      where: { userId },
    });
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
          companyName: dto.companyName,
          employedIn: dto.employedIn,
          annualIncome: dto.annualIncome,
          workLocation: dto.workLocation,
          city: dto.city,
          state: dto.state,
          pincode: dto.pincode,
          kootam: dto.kootam,
          subCaste: dto.subCaste,
          diet: dto.diet,
          smoking: dto.smoking,
          drinking: dto.drinking,
          physicalStatus: dto.physicalStatus,
          aboutMe: dto.aboutMe,
        },
      });

      if (dto.allowPhotoSharing) {
        await tx.consentRecord.create({
          data: {
            userId,
            consentType: 'PHOTO_SHARING',
            policyVersion: 'v1.0',
            granted: true,
            grantedAt: new Date(),
          },
        });
      }

      // Women get a permanent free PREMIUM subscription — no expiry.
      if (dto.gender === 'FEMALE') {
        await this.grantWomenFreeSubscription(userId, tx);
      }

      return profile;
    });
  }

  async updateProfile(userId: string, dto: UpdateProfileDto) {
    const existing = await this.prisma.matrimonyProfile.findUnique({
      where: { userId },
      select: { id: true },
    });
    if (!existing) throw new NotFoundException('Profile not found');

    return this.prisma.matrimonyProfile.update({
      where: { userId },
      data: {
        fullName: dto.fullName,
        gender: dto.gender,
        dob: dto.dob ? new Date(dto.dob) : undefined,
        heightCm: dto.heightCm,
        maritalStatus: dto.maritalStatus,
        highestEducation: dto.highestEducation,
        occupation: dto.occupation,
        companyName: dto.companyName,
        employedIn: dto.employedIn,
        annualIncome: dto.annualIncome,
        workLocation: dto.workLocation,
        city: dto.city,
        state: dto.state,
        pincode: dto.pincode,
        kootam: dto.kootam,
        subCaste: dto.subCaste,
        diet: dto.diet,
        smoking: dto.smoking,
        drinking: dto.drinking,
        physicalStatus: dto.physicalStatus,
        aboutMe: dto.aboutMe,
      },
    });
  }

  async searchProfiles(userId: string, dto: SearchProfileDto) {
    const {
      gender,
      ageMin,
      ageMax,
      location,
      education,
      occupation,
      kootam,
      maritalStatus,
      page = 1,
      pageSize = 10,
    } = dto;

    const where: Prisma.MatrimonyProfileWhereInput = {
      userId: { not: userId },
      gender: gender ? gender : undefined,
      maritalStatus: maritalStatus ? maritalStatus : undefined,
      workLocation: location
        ? { contains: location, mode: 'insensitive' }
        : undefined,
      highestEducation: education
        ? { contains: education, mode: 'insensitive' }
        : undefined,
      occupation: occupation
        ? { contains: occupation, mode: 'insensitive' }
        : undefined,
      kootam: kootam
        ? { contains: kootam, mode: 'insensitive' }
        : undefined,
    };

    if (ageMin || ageMax) {
      const today = new Date();
      const minDate = new Date(
        today.getFullYear() - (ageMax || 70),
        today.getMonth(),
        today.getDate(),
      );
      const maxDate = new Date(
        today.getFullYear() - (ageMin || 18),
        today.getMonth(),
        today.getDate(),
      );
      where.dob = { gte: minDate, lte: maxDate };
    }

    const [items, total] = await Promise.all([
      this.prisma.matrimonyProfile.findMany({
        where,
        skip: (page - 1) * pageSize,
        take: pageSize,
        orderBy: { createdAt: 'desc' },
        include: {
          photos: {
            where: { isPrimary: true },
            select: { url: true, privacy: true },
          },
          verification: {
            select: { status: true },
          },
        },
      }),
      this.prisma.matrimonyProfile.count({ where }),
    ]);

    return {
      items,
      total,
      page,
      pageSize,
      hasNextPage: page * pageSize < total,
    };
  }

  async getProfileById(profileId: string, viewerId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { id: profileId },
      include: {
        familyDetails: true,
        horoscopeDetails: true,
        photos: true,
        verification: true,
        user: { select: { email: true, phone: true } },
      },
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

    const visiblePhotos = profile.photos.filter((photo) => {
      if (isOwner) return true;
      if (photo.privacy === 'PUBLIC') return true;
      if (photo.privacy === 'PROTECTED' && acceptedInterest) return true;
      return false;
    });

    const premium = await this.hasActiveSubscription(viewerId);

    const showContact = isOwner || !!acceptedInterest || premium;
    const contactDetails = showContact ? profile.user : null;

    return { ...profile, photos: visiblePhotos, user: contactDetails };
  }

  async getPublicProfileById(profileId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { id: profileId },
      select: {
        fullName: true,
        gender: true,
        city: true,
        occupation: true,
        highestEducation: true,
        maritalStatus: true,
      },
    });
    if (!profile) throw new NotFoundException('Profile not found');
    return profile;
  }

  async getPreferences(userId: string) {
    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { userId },
    });
    if (!profile) throw new NotFoundException('Profile not found');

    let pref = await this.prisma.partnerPreference.findUnique({
      where: { profileId: profile.id },
    });
    if (!pref) {
      pref = await this.prisma.partnerPreference.create({
        data: { profileId: profile.id },
      });
    }
    return pref;
  }

  async updatePreferences(userId: string, dto: UpdatePreferenceDto) {
    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { userId },
    });
    if (!profile) throw new NotFoundException('Profile not found');

    return this.prisma.partnerPreference.upsert({
      where: { profileId: profile.id },
      update: dto,
      create: { profileId: profile.id, ...dto },
    });
  }

  // ---------------------------------------------------------------------
  // Premium helpers
  // ---------------------------------------------------------------------

  private async hasActiveSubscription(userId: string): Promise<boolean> {
    const sub = await this.prisma.subscription.findFirst({
      where: {
        userId,
        status: SubscriptionStatus.ACTIVE,
        OR: [
          { currentPeriodEnd: { gt: new Date() } },
          { currentPeriodEnd: null },
        ],
      },
      select: { id: true },
    });
    if (sub) return true;

    const profile = await this.prisma.matrimonyProfile.findUnique({
      where: { userId },
      select: { gender: true },
    });
    if (profile?.gender === 'FEMALE') {
      try {
        await this.grantWomenFreeSubscription(userId);
        return true;
      } catch (err) {
        this.logger.error(
          `Failed to grant women-free subscription for ${userId}`,
          err instanceof Error ? err.stack : undefined,
        );
        return false;
      }
    }

    return false;
  }

  private async grantWomenFreeSubscription(
    userId: string,
    tx?: Prisma.TransactionClient,
  ): Promise<void> {
    const db = tx ?? this.prisma;

    const plan = await db.plan.upsert({
      where: { name: WOMEN_FREE_PLAN_NAME },
      update: { isActive: true },
      create: {
        name: WOMEN_FREE_PLAN_NAME,
        price: 0,
        currency: 'INR',
        interval: PlanInterval.YEARLY,
        features: { womenFree: true },
        isActive: true,
      },
    });

    const existing = await db.subscription.findFirst({
      where: {
        userId,
        planId: plan.id,
        status: SubscriptionStatus.ACTIVE,
      },
    });
    if (existing) return;

    await db.subscription.create({
      data: {
        userId,
        planId: plan.id,
        status: SubscriptionStatus.ACTIVE,
        startsAt: new Date(),
        currentPeriodEnd: null,
      },
    });
  }
}
