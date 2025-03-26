import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { TelegramService } from './telegram.service';
import { AppResponse } from '@crm/shared';
import { Response } from 'express';

@Controller('telegram')
export class TelegramController {
  constructor(private readonly telegraphService: TelegramService) {}

  @Post()
  async getSubscribeID(@Res() res: Response, @Body() { email }: { email: string }) {
    try {
      // const links = await this.telegraphService.createPages(email);
      // if (links!) {
      //   return res
      //     .status(HttpStatus.CREATED)
      //     .json(new AppResponse(true, links));
      // } else {
      //   return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
      // }
    } catch (error) {
      return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }
}
