import { Controller, Post, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { WebhookService } from './webhook.service';

@Controller('webhook')
export class WebhookController {
  constructor(private readonly webhookService: WebhookService) {}

  @Post('appstore')
  async handleAppStoreWebhook(@Req() req: Request, @Res() res: Response) {
    console.log('📩 Получено уведомление от App Store:', req.body);

    // Обработка уведомления о статусе приложения
    await this.webhookService.processNotification(req.body);

    res.status(200).send('OK');
  }
}