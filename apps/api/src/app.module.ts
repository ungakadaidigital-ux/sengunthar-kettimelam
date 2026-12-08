import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './prisma/prisma.module';
import { RedisModule } from './redis/redis.module';

@Module({
  imports: [
    // Load .env from apps/api/.env when run via pnpm --filter @kettimelam/api
    ConfigModule.forRoot({ isGlobal: true }),

    // Global HTTP rate limit: 100 requests per 60 seconds per IP.
    ThrottlerModule.forRoot([
      {
        ttl: 60_000,
        limit: 100,
      },
    ]),

    // Data-layer modules (both @Global)
    PrismaModule,
    RedisModule,

    // Feature modules will be added in subsequent phases (Auth, Profile, etc.)
  ],
  providers: [
    // Apply the throttler guard to every route
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
