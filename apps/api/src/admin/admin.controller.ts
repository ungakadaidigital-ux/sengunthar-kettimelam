import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminJwtGuard } from './guards/admin-jwt.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IsIn, IsUUID } from 'class-validator';

class ReviewDto {
  @IsIn(['VERIFIED', 'REJECTED']) status!: 'VERIFIED' | 'REJECTED';
}

@Controller('admin')
@UseGuards(AdminJwtGuard)
export class AdminController {
  constructor(private admin: AdminService) {}

  @Get('verifications')
  getPending() {
    return this.admin.getPendingVerifications();
  }

  @Post('verifications/:id/review')
  review(@Param('id') id: string, @Body() dto: ReviewDto, @CurrentUser('id') adminId: string) {
    return this.admin.verifyProfile(id, dto.status, adminId);
  }
}
