import { Controller, Delete, Get, Param, Post, UseGuards } from '@nestjs/common';
import { ActivityService } from './activity.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Controller('activity')
@UseGuards(JwtAuthGuard)
export class ActivityController {
  constructor(private activity: ActivityService) {}

  @Post('save/:profileId')
  saveProfile(@CurrentUser('id') userId: string, @Param('profileId') profileId: string) {
    return this.activity.saveProfile(userId, profileId);
  }

  @Delete('save/:profileId')
  unsaveProfile(@CurrentUser('id') userId: string, @Param('profileId') profileId: string) {
    return this.activity.unsaveProfile(userId, profileId);
  }

  @Get('saved')
  getSaved(@CurrentUser('id') userId: string) {
    return this.activity.getSavedProfiles(userId);
  }

  @Post('view/:profileId')
  recordView(@CurrentUser('id') userId: string, @Param('profileId') profileId: string) {
    return this.activity.recordView(userId, profileId);
  }

  @Get('recent')
  getRecent(@CurrentUser('id') userId: string) {
    return this.activity.getRecentlyViewed(userId);
  }
}
