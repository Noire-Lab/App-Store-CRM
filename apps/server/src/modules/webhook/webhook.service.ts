import { Injectable } from '@nestjs/common';

@Injectable()
export class WebhookService {
  async processNotification(data: any) {
    if (data && data.data) {
      const { type, attributes } = data.data;
      if (type === 'APP_STATUS_CHANGED') {
        console.log('🔄 Новый статус приложения:', attributes.status);
        // Тут можно обновлять БД, отправлять уведомления в Telegram и т.д.
      }
    }
  }
}