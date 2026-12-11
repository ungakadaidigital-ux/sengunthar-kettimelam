import { Body, Controller, Get, Param, ParseUUIDPipe, Post, UseGuards } from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { CreateProfileDto, SearchProfileDto } from './dto';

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

  @Get('search')
  searchProfiles(@CurrentUser('id') userId: string, @Param() dto: SearchProfileDto) {
    // Note: In production, use @Query() instead of @Param() for search
    return this.profiles.searchProfiles(userId, dto);
  }

  // புதிதாகச் சேர்க்கப்பட்ட API (வரன் விவரம் பெற)
  @Get(':id')
  getProfileById(
    @Param('id', ParseUUIDPipe) id: string, 
    @CurrentUser('id') viewerId: string
  ) {
    return this.profiles.getProfileById(id, viewerId);
  }
}
