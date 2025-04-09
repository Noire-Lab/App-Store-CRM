import { AppResponse } from '@crm/shared';
import {
  Controller,
  Get,
  HttpStatus,
  Param,
  Query,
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
  async find(@Res() res: Response, @Query() query: AnalyticsQueryDto) {
    try {
      const appsClicks = await this.analyticsService.findAll(query);
      return res.status(HttpStatus.OK).json(new AppResponse(true, appsClicks));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }

  @Get(':id')
  @UsePipes(new ValidationPipe({ transform: true }))
  async findOne(
    @Param('id') id: string,
    @Query() query: AnalyticsQueryDto,
    @Res() res: Response,
  ) {
    try {
      const appsClicks = await this.analyticsService.findAll(query, id);
      return res.status(HttpStatus.OK).json(new AppResponse(true, appsClicks));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }
}
