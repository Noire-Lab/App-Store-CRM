import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Post,
  Res,
} from '@nestjs/common';
import { AppStoreService } from './appstore.service';
import { Response } from 'express';
import { Public } from '@/common/decorators/public.decorator';
import { AppStoreTokenDto, PushNotificationDto } from './appstore.dto';

@Controller('appstore')
export class AppStoreController {
  constructor(private readonly appstoreService: AppStoreService) {}

  @Public()
  @Get('analytics')
  async getAnalyticsData(@Res() res: Response, @Body() body: AppStoreTokenDto) {
    const data = await this.appstoreService.getAnalyticsData(body);

    res.status(HttpStatus.OK).json(data);
  }

  @Public()
  @Post('analytics/:bundleId')
  async getAnalyticsDataForBundleId(
    @Res() res: Response,
    @Param('bundleId') id: string,
    @Body() body: AppStoreTokenDto,
  ) {
    const data = await this.appstoreService.getAnalyticsDataForBundleId(
      id,
      body,
    );

    res.status(HttpStatus.OK).json(data);
  }

  @Post('push')
  async push(
    @Res() res: Response,
    @Body()
    body: PushNotificationDto & AppStoreTokenDto,
  ) {
    await this.appstoreService.sendPushNotification(body);

    res.status(HttpStatus.OK).send();
  }
}
