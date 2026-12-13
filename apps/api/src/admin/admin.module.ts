import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';
import { PrismaModule } from '../prisma/prisma.module';
import { NotificationsModule } from '../notifications/notifications.module'; // <-- இதைச் சேர்க்கவும்

@Module({
  imports: [
    PrismaModule, 
    NotificationsModule // <-- இதைச் சேர்க்கவும்
  ],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
