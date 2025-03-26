import { Body, Controller, HttpStatus, Post, Res } from '@nestjs/common';
import { TelegraphService } from './telegraph.service';
import { AppResponse } from '@crm/shared';
import { Response } from 'express';

@Controller('telegraph')
export class TelegraphController {
  constructor(private readonly telegraphService: TelegraphService) {}

  @Post()
  async getSupportLink(@Res() res: Response, @Body() { email }: { email: string }) {
    try {
      const links = await this.telegraphService.createPages(email);
      if (links!) {
        return res
          .status(HttpStatus.CREATED)
          .json(new AppResponse(true, links));
      } else {
        return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
      }
    } catch (error) {
      return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }
}
