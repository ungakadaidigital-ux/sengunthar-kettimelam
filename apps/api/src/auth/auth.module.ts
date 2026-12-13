import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { OtpService } from './otp.service';
import { JwtStrategy } from './strategies/jwt.strategy';

import { PrismaModule } from '../prisma/prisma.module';
import { RedisModule } from '../redis/redis.module';
import { GatewayService } from '../notifications/gateway.service'; // <-- நேரடியாக இம்போர்ட் செய்யவும்

@Module({
  imports: [
    PassportModule, 
    JwtModule.register({}),
    PrismaModule,
    RedisModule
  ],
  controllers: [AuthController],
  providers: [
    AuthService, 
    OtpService, 
    JwtStrategy, 
    GatewayService // <-- இங்கே நேரடியாகச் சேர்க்கவும்
  ],
  exports: [AuthService],
})
export class AuthModule {}
