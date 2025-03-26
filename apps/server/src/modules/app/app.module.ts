import appConfig from '@/common/config/app.config';
import cookieConfig from '@/common/config/cookie.config';
import jwtConfig from '@/common/config/jwt.config';
import { ApplicationSeedModule } from '@/modules/application_seed/application_seed.module';
import { AppsModule } from '@/modules/apps/apps.module';
import { AuthModule } from '@/modules/auth/auth.module';
import { PrismaModule } from '@/modules/prisma/prisma.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { UserModule } from '../users/users.module';
import { AppService } from './app.service';
import { AppController } from './app.controller';
import { DomainModule } from '../domain/domain.module';
import { JSONDataModule } from '../jsondata/jsondata.module';
import { TelegraphModule } from '../telegraph/telegraph.module';
import { AppStoreModule } from '../appstore/appstore.module';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { TelegramModule } from '../telegram/telegram.module';
import { HttpModule } from '@nestjs/axios';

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
    PrismaModule,
    AuthModule,
    UserModule,
    ApplicationSeedModule,
    AppsModule,
    DomainModule,
    JSONDataModule,
    TelegraphModule,
    TelegramModule,
    AppStoreModule,
  ],
  controllers: [AppController],
  providers: [AppService],
  exports: [],
})
export class AppModule {}
