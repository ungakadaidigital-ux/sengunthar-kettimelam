import { Body, Controller, Delete, Get, Param, Post, UseGuards, Patch } from '@nestjs/common';
import { PhotosService } from './photos.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IsIn, IsString } from 'class-validator';

class AddPhotoDto {
  @IsString() url!: string;
  @IsIn(['PUBLIC', 'PROTECTED', 'PRIVATE']) privacy!: 'PUBLIC' | 'PROTECTED' | 'PRIVATE';
}

class UpdatePrivacyDto {
  @IsIn(['PUBLIC', 'PROTECTED', 'PRIVATE']) privacy!: 'PUBLIC' | 'PROTECTED' | 'PRIVATE';
}

@Controller('photos')
@UseGuards(JwtAuthGuard)
export class PhotosController {
  constructor(private photos: PhotosService) {}

  @Post()
  addPhoto(@CurrentUser('id') userId: string, @Body() dto: AddPhotoDto) {
    return this.photos.addPhoto(userId, dto.url, dto.privacy);
  }

  @Get('me')
  getMyPhotos(@CurrentUser('id') userId: string) {
    return this.photos.getMyPhotos(userId);
  }

  @Patch(':id/privacy')
  updatePrivacy(
    @CurrentUser('id') userId: string, 
    @Param('id') id: string, 
    @Body() dto: UpdatePrivacyDto
  ) {
    return this.photos.updatePhotoPrivacy(userId, id, dto.privacy);
  }

  @Delete(':id')
  deletePhoto(@CurrentUser('id') userId: string, @Param('id') id: string) {
    return this.photos.deletePhoto(userId, id);
  }

  @Get(':profileId')
  getPhotos(@Param('profileId') profileId: string, @CurrentUser('id') viewerId: string) {
    return this.photos.getProfilePhotos(profileId, viewerId);
  }
}
