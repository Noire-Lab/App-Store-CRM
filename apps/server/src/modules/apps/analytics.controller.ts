import { GuardedRequest } from '@/common/types';
import { AppResponse } from '@crm/shared';
import {
  Controller,
  Get,
  HttpStatus,
  Query,
  Req,
  Res,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { Response } from 'express';
import { AnalyticsService } from './analytics.service';
import { AnalyticsQueryDto } from './apps.dto';

@Controller('analytics')
export class AnalyticsController {
  constructor(private readonly analyticsService: AnalyticsService) {}

  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  async get(
    @Req() req: GuardedRequest,
    @Res() res: Response,
    @Query() query: AnalyticsQueryDto,
  ) {
    console.log(query, 'query')
    try {
      const appsClicks = await this.analyticsService.findAll(query);
      return res.status(HttpStatus.OK).json(new AppResponse(true, appsClicks));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }
}
