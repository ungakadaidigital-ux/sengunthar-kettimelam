import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { AdminJwtGuard } from './guards/admin-jwt.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IsIn } from 'class-validator';

class ReviewDto {
  @IsIn(['VERIFIED', 'REJECTED']) status!: 'VERIFIED' | 'REJECTED';
}

class ResolveReportDto {
  @IsIn(['RESOLVED', 'DISMISSED']) status!: 'RESOLVED' | 'DISMISSED';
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

  @Get('reports')
  getReports() {
    return this.admin.getReports();
  }

  @Patch('reports/:id')
  resolveReport(@Param('id') id: string, @Body() dto: ResolveReportDto, @CurrentUser('id') adminId: string) {
    return this.admin.resolveReport(id, dto.status, adminId);
  }
}
