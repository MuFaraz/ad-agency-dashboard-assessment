import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationsGateway } from './notifications.gateway';
import { AlertsService } from './alerts.service';
import { Campaign } from '../campaigns/entities/campaign.entity';
import { Notification } from './entities/notification.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Campaign, Notification])],
  providers: [NotificationsGateway, AlertsService],
  exports: [NotificationsGateway, AlertsService],
})
export class NotificationsModule {}
