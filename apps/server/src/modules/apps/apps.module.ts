import { Module } from '@nestjs/common';
import { AppsController } from './apps.controller';
import { AppsService, LANDINGS_PATH } from './apps.service';
import { AppService } from '../app/app.service';
import { ServeStaticModule } from '@nestjs/serve-static';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: LANDINGS_PATH,
      serveRoot: '/api/landings',
    }),
  ],
  controllers: [AppsController, AnalyticsController],
  providers: [AppsService, AppService, AnalyticsService],
  exports: [AppsService, AnalyticsService],
})
export class AppsModule {}
