import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Patch,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ProfilesService } from './profiles.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import {
  CreateProfileDto,
  SearchProfileDto,
  UpdatePreferenceDto,
  UpdateProfileDto,
} from './dto';

@Controller('profiles')
export class ProfilesController {
  constructor(private profiles: ProfilesService) {}

  @Get('public/:id')
  getPublicProfile(@Param('id', ParseUUIDPipe) id: string) {
    return this.profiles.getPublicProfileById(id);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMyProfile(@CurrentUser('id') userId: string) {
    return this.profiles.getMyProfile(userId);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  createProfile(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateProfileDto,
  ) {
    return this.profiles.createProfile(userId, dto);
  }

  @Patch()
  @UseGuards(JwtAuthGuard)
  updateProfile(
    @CurrentUser('id') userId: string,
    @Body() dto: UpdateProfileDto,
  ) {
    return this.profiles.updateProfile(userId, dto);
  }

  @Get('search')
  @UseGuards(JwtAuthGuard)
  searchProfiles(
    @CurrentUser('id') userId: string,
    @Query() dto: SearchProfileDto,
  ) {
    return this.profiles.searchProfiles(userId, dto);
  }

  @Get('preferences')
  @UseGuards(JwtAuthGuard)
  getPreferences(@CurrentUser('id') userId: string) {
    return this.profiles.getPreferences(userId);
  }

  @Patch('preferences')
  @UseGuards(JwtAuthGuard)
  updatePreferences(
    @CurrentUser('id') userId: string,
    @Body() dto: UpdatePreferenceDto,
  ) {
    return this.profiles.updatePreferences(userId, dto);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getProfileById(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser('id') viewerId: string,
  ) {
    return this.profiles.getProfileById(id, viewerId);
  }
}
