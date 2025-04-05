import { Module } from '@nestjs/common';
import { AppStoreService } from './apple.appstore.service';
import { AppStoreController } from './apple.appstore.controller';
import { AppsModule } from '../apps/apps.module';
import { AppleAccountController } from './apple.account.controller';
import { AppleAccountService } from './apple.account.service';

@Module({
  imports: [AppsModule],
  controllers: [AppStoreController, AppleAccountController],
  providers: [AppStoreService, AppleAccountService],
  exports: [AppStoreService, AppleAccountService],
})
export class AppleModule {}
