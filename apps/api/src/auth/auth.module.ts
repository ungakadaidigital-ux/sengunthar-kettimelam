import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { OtpService } from './otp.service';
import { JwtStrategy } from './strategies/jwt.strategy';

// புதிதாகச் சேர்க்கப்பட்டவை
import { PrismaModule } from '../prisma/prisma.module';
import { RedisModule } from '../redis/redis.module';
import { NotificationsModule } from '../notifications/notifications.module'; 

@Module({
  imports: [
    PassportModule, 
    JwtModule.register({}),
    PrismaModule,      // <-- PrismaService கிடைக்க
    RedisModule,       // <-- RedisService கிடைக்க
    NotificationsModule // <-- GatewayService கிடைக்க (இது NotificationsModule-ல் இருந்தால்)
  ],
  controllers: [AuthController],
  providers: [AuthService, OtpService, JwtStrategy],
  exports: [AuthService],
})
export class AuthModule {}
