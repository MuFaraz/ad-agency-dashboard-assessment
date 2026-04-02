import { 
    WebSocketGateway, 
    WebSocketServer, 
    SubscribeMessage, 
    OnGatewayInit,
    OnGatewayConnection,
    OnGatewayDisconnect
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class NotificationsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer() server: Server;
  private logger: Logger = new Logger('NotificationsGateway');

  afterInit(server: Server) {
    this.logger.log('Notifications Gateway Initialized');
  }

  handleConnection(client: Socket, ...args: any[]) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('subscribeToCampaign')
  handleCampaignSubscription(client: Socket, campaignId: string) {
    client.join(`campaign_${campaignId}`);
    return { event: 'subscribed', data: campaignId };
  }

  sendNotification(userId: string, payload: any) {
    this.server.emit('notification', payload);
  }

  sendCampaignAlert(campaignId: string, alert: any) {
    this.server.to(`campaign_${campaignId}`).emit('campaignAlert', alert);
  }
}
