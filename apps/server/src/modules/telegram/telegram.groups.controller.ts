import { GuardedRequest } from '@/common/types';
import {
  Controller,
  HttpStatus,
  Get,
  Req,
  Res,
  Delete,
  Param,
  Post,
} from '@nestjs/common';
import { Response } from 'express';
import { TelegramService } from './telegram.service';

@Controller('telegram-groups')
export class TelegramGroupsController {
  constructor(private readonly telegramService: TelegramService) {}

  @Get()
  async get(@Req() req: GuardedRequest, @Res() res: Response) {}

  @Post('check')
  async check(@Req() req: GuardedRequest, @Res() res: Response) {}

  @Delete(':id')
  async remove(@Param('id') telegramGroupId: string, @Res() res: Response) {}
}
