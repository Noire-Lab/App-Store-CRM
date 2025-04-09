import { Body, Controller, HttpStatus, Param, Post, Res } from '@nestjs/common';
import { TelegraphService } from './telegraph.service';
import { AppResponse } from '@crm/shared';
import { Response } from 'express';
import { AppStoreService } from '../apple/apple.appstore.service';
import { AppStoreTokenDto } from '@/common/types/dto';

@Controller('telegraph')
export class TelegraphController {
  constructor(
    private readonly telegraphService: TelegraphService,
  ) {}

  @Post(':id')
  async getSupportLink(
    @Param('id') appStoreId: string,
    @Body() body: { email: string },
    @Res() res: Response,
  ) {
    console.log(appStoreId, 'appId')
    try {
      const links = await this.telegraphService.createPagesAndSetAppMetaData(appStoreId, body.email);
      if (links) {
        return res
          .status(HttpStatus.CREATED)
          .json(new AppResponse(true, links));
      } else {
        return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(new AppResponse(false));
      }
    } catch (error) {
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json(new AppResponse(false));
    }
  }
}
