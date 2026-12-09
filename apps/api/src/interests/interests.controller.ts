import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { InterestsService } from './interests.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';
import { IsIn, IsUUID } from 'class-validator';

class SendInterestDto {
  @IsUUID() receiverId!: string;
}

class RespondInterestDto {
  @IsIn(['ACCEPTED', 'DECLINED']) status!: 'ACCEPTED' | 'DECLINED';
}

@Controller('interests')
@UseGuards(JwtAuthGuard)
export class InterestsController {
  constructor(private interests: InterestsService) {}

  @Post()
  send(@CurrentUser('id') userId: string, @Body() dto: SendInterestDto) {
    return this.interests.sendInterest(userId, dto.receiverId);
  }

  @Patch(':id')
  respond(@Param('id') id: string, @CurrentUser('id') userId: string, @Body() dto: RespondInterestDto) {
    return this.interests.respondToInterest(id, userId, dto.status);
  }

  @Get('my')
  getMy(@CurrentUser('id') userId: string) {
    return this.interests.getMyInterests(userId);
  }
}
