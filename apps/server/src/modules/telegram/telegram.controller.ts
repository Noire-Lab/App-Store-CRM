import { GuardedRequest } from '@/common/types';
import {
  Controller,
  HttpStatus,
  Get,
  Req,
  Res,
  Delete,
  Param,
} from '@nestjs/common';
import { Response } from 'express';
import { TelegramService } from './telegram.service';

@Controller('telegram')
export class TelegramController {
  constructor(private readonly telegramService: TelegramService) {}

  @Get()
  async generateTelegramLinkWithToken(
    @Req() req: GuardedRequest,
    @Res() res: Response,
  ) {
    const link = await this.telegramService.generateTelegramLinkWithToken(
      req.user.userId,
    );
    res.status(HttpStatus.OK).send(link);
  }

  @Delete(':id')
  async unlinkTelegramAccount(
    @Param('id') telegramChatId: string,
    @Res() res: Response,
  ) {
    await this.telegramService.unlinkTelegramAccount(telegramChatId);
    res.status(HttpStatus.OK).send();
  }
}
