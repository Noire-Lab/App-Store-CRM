import { Module } from '@nestjs/common';
import { AppsController } from './apps.controller';
import { AppsService, LANDINGS_PATH } from './apps.service';
import { ServeStaticModule } from '@nestjs/serve-static';
import { AnalyticsController } from './analytics.controller';
import { AnalyticsService } from './analytics.service';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: LANDINGS_PATH,
      serveRoot: '/api/landings',
    }),
  ],
  controllers: [AppsController, AnalyticsController],
  providers: [AppsService, AnalyticsService],
  exports: [AppsService, AnalyticsService],
})
export class AppsModule {}
