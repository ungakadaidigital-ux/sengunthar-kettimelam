import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { CreateProfileDto } from './dto';

@Controller('profiles')
@UseGuards(JwtAuthGuard)
export class ProfilesController {
  constructor(private profiles: ProfilesService) {}

  @Get('me')
  getMyProfile(@CurrentUser('id') userId: string) {
    return this.profiles.getMyProfile(userId);
  }

  @Post()
  createProfile(@CurrentUser('id') userId: string, @Body() dto: CreateProfileDto) {
    return this.profiles.createProfile(userId, dto);
  }
}
