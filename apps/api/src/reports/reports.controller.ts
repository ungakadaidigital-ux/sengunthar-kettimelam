import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { ReportReason } from '@prisma/client';

class CreateReportDto {
  @IsUUID() reportedUserId!: string;
  @IsEnum(ReportReason) reason!: ReportReason;
  @IsOptional() @IsString() description?: string;
}

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class ReportsController {
  constructor(private reports: ReportsService) {}

  @Post()
  createReport(@CurrentUser('id') userId: string, @Body() dto: CreateReportDto) {
    return this.reports.createReport(userId, dto.reportedUserId, dto.reason, dto.description);
  }
}
