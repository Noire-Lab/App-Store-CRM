import appConfig from '@/common/config/app.config';
import cookieConfig from '@/common/config/cookie.config';
import jwtConfig from '@/common/config/jwt.config';
import { ApplicationSeedModule } from '@/modules/seed/seed.module';
import { AppsModule } from '@/modules/apps/apps.module';
import { AuthModule } from '@/modules/auth/auth.module';
import { PrismaModule } from '@/modules/prisma/prisma.module';
import { HttpModule } from '@nestjs/axios';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { UserModule } from './modules/users/users.module';
import { DomainModule } from './modules/domain/domain.module';
import { JSONDataModule } from './modules/jsondata/jsondata.module';
import { TelegraphModule } from './modules/telegraph/telegraph.module';
import { TelegramModule } from './modules/telegram/telegram.module';
import { AppleModule } from './modules/apple/apple.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [appConfig, cookieConfig, jwtConfig],
      isGlobal: true,
    }),
    EventEmitterModule.forRoot({
      global: true,
    }),
    HttpModule.register({
      timeout: 5000,
      maxRedirects: 5,
      global: true,
    }),
    ScheduleModule.forRoot(),
    PrismaModule,
    AuthModule,
    UserModule,
    ApplicationSeedModule,
    AppsModule,
    DomainModule,
    JSONDataModule,
    TelegraphModule,
    TelegramModule,
    AppleModule,
  ],
  controllers: [AppController],
  providers: [AppService],
  exports: [],
})
export class AppModule {}
