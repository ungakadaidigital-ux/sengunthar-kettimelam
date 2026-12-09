import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';

// Core Modules
import { PrismaModule } from './prisma/prisma.module';
import { RedisModule } from './redis/redis.module';

// Feature Modules
import { AuthModule } from './auth/auth.module';
import { ProfilesModule } from './profiles/profiles.module';
import { InterestsModule } from './interests/interests.module';
import { HoroscopeModule } from './horoscope/horoscope.module';
import { PhotosModule } from './photos/photos.module';
import { PaymentsModule } from './payments/payments.module';
import { UsersModule } from './users/users.module';
import { AdminModule } from './admin/admin.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRoot([{ ttl: 60_000, limit: 100 }]),
    
    // Core Layer
    PrismaModule,
    RedisModule,

    // Feature Layer
    AuthModule,
    ProfilesModule,
    InterestsModule,   // <-- புதிதாக இணைக்கப்பட்டது
    HoroscopeModule,   // <-- புதிதாக இணைக்கப்பட்டது
    PhotosModule,      // <-- புதிதாக இணைக்கப்பட்டது
    PaymentsModule,
    UsersModule,
    AdminModule,
  ],
  providers: [{ provide: APP_GUARD, useClass: ThrottlerGuard }],
})
export class AppModule {}
