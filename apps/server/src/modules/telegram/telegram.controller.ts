import { GuardedRequest } from '@/common/types';
import { Controller, HttpStatus, Get, Req, Res } from '@nestjs/common';
import { Response } from 'express';
import { TelegramService } from './telegram.service';
import { AppResponse } from '@crm/shared';

@Controller('telegram')
export class TelegramController {
  constructor(private readonly telegramService: TelegramService) {}

  @Get()
  async generateTelegramLinkWithToken(
    @Req() req: GuardedRequest,
    @Res() res: Response,
  ) {
    console.log('first')
    const link = await this.telegramService.generateTelegramLinkWithToken(
      req.user.userId,
    );
    res.status(HttpStatus.OK).json(new AppResponse(true, link));
  }
}
