import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { HoroscopeService } from './horoscope.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { IsString } from 'class-validator';

class CalculatePoruthamDto {
  @IsString() boyRasi!: string;
  @IsString() boyNakshatram!: string;
  @IsString() girlRasi!: string;
  @IsString() girlNakshatram!: string;
}

@Controller('horoscope')
export class HoroscopeController {
  constructor(private horoscope: HoroscopeService) {}

  @Post('match')
  @UseGuards(JwtAuthGuard)
  match(@Body() dto: CalculatePoruthamDto) {
    return this.horoscope.calculatePorutham(
      dto.boyRasi, dto.boyNakshatram,
      dto.girlRasi, dto.girlNakshatram
    );
  }
}
