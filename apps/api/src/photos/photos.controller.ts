import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { PhotosService } from './photos.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IsIn, IsString } from 'class-validator';

class AddPhotoDto {
  @IsString() url!: string;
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

  @Get(':profileId')
  getPhotos(@Param('profileId') profileId: string, @CurrentUser('id') viewerId: string) {
    return this.photos.getProfilePhotos(profileId, viewerId);
  }
}
