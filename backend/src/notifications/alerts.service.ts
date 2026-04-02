import { Injectable, Logger } from '@nestjs/common';
import { NotificationsGateway } from './notifications.gateway';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Campaign } from '../campaigns/entities/campaign.entity';
import { Notification } from './entities/notification.entity';

@Injectable()
export class AlertsService {
  private readonly logger = new Logger(AlertsService.name);

  constructor(
    private readonly notificationsGateway: NotificationsGateway,
    @InjectRepository(Campaign)
    private readonly campaignsRepository: Repository<Campaign>,
    @InjectRepository(Notification)
    private readonly notificationRepository: Repository<Notification>,
  ) {}

  // Mock checking thresholds (in real life this would be triggered by a cron job or analytics event)
  async checkCampaignThresholds(campaignId: string) {
    const campaign = await this.campaignsRepository.findOne({ where: { id: campaignId } });
    if (!campaign) return;

    const ctr = (campaign.clicks / campaign.impressions) * 100;
    const spendPercentage = (campaign.spend / campaign.budget) * 100;

    // Rule 1: CTR Alert
    if (ctr < 1.0) {
      const payload = {
        title: 'Low CTR Alert',
        message: `Campaign ${campaign.name} has dropped below 1% CTR (${ctr.toFixed(2)}%)`,
        type: 'danger',
        campaign_id: campaign.id
      };
      await this.notificationRepository.save(payload);
      this.notificationsGateway.sendNotification('admin', payload);
    }

    // Rule 2: Budget Alert
    if (spendPercentage >= 90) {
      const payload = {
        title: 'Budget Threshold Reached',
        message: `Campaign ${campaign.name} has consumed ${spendPercentage.toFixed(1)}% of its budget.`,
        type: 'warning',
        campaign_id: campaign.id
      };
      await this.notificationRepository.save(payload);
      this.notificationsGateway.sendNotification('admin', payload);
    }
  }
}
