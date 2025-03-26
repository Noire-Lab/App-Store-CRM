import { AppResponse, CounterNames } from '@crm/shared';
import { Controller, Get, HttpStatus, Query, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { AppService } from './app.service';
import { AppStatus } from 'prisma-package';
import { AppsService } from '../apps/apps.service';
import { Public } from '@/common/decorators/public.decorator';
import { AnalyticsService } from '../apps/analytics.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly appsService: AppsService,
    private readonly analyticsService: AnalyticsService,
    
  ) {}

  @Get('counter')
  async getCounter(@Res() res: Response, @Query('names') names: string) {
    const counters = await this.appService.findMany(
      names.split(',') as CounterNames<AppStatus>[],
    );
    const transformed = counters.reduce((acc, value) => {
      acc[value.name] = {
        id: value.id,
        name: value.name,
        count: value.count,
      };
      return acc;
    }, {});

    return res.status(HttpStatus.OK).json(new AppResponse(true, transformed));
  }

  @Public()
  @Get('data')
  async getData(
    @Res() res: Response,
    @Req() req: Request,
    @Query('app_key') app_key: string,
  ) {
    if (!app_key) {
      return res.status(HttpStatus.FORBIDDEN).json(new AppResponse(false));
    }

    await this.appsService.getData(req, res, app_key);
  }

  // @Public()
  // @Get('click')
  // async click(
  //   @Res() res: Response,
  //   @Req() req: Request,
  //   @Query('app_key') app_key?: string,
  //   @Query('click_from') click_from?: string,
  // ) {
  //   if (!app_key) {
  //     return res.status(HttpStatus.FORBIDDEN).json(new AppResponse(false));
  //   }

  //   await this.analyticsService.click(req, res, app_key, click_from);
  // }
}
