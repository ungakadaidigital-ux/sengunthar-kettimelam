import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { VerificationService } from './verification.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IsIn, IsString } from 'class-validator';

class SubmitVerificationDto {
  @IsIn(['AADHAAR', 'PAN', 'PASSPORT']) idType!: string;
  @IsString() idNumber!: string;
  @IsString() documentUrl!: string;
}

@Controller('verifications')
@UseGuards(JwtAuthGuard)
export class VerificationController {
  constructor(private verification: VerificationService) {}

  @Get('me')
  getMyVerification(@CurrentUser('id') userId: string) {
    return this.verification.getMyVerification(userId);
  }

  @Post()
  submitVerification(@CurrentUser('id') userId: string, @Body() dto: SubmitVerificationDto) {
    return this.verification.submitVerification(userId, dto.idType, dto.idNumber, dto.documentUrl);
  }
}
