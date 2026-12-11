import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { GatewayService } from './gateway.service';

@Module({
  controllers: [NotificationsController],
  providers: [NotificationsService, GatewayService],
  exports: [NotificationsService],
})
export class NotificationsModule {}
