import { Module } from '@nestjs/common';
import { AppStoreService } from './appstore.service';
import { AppStoreController } from './appstore.controller';

@Module({
  controllers: [AppStoreController],
  providers: [AppStoreService],
  exports: [AppStoreService],
})
export class AppStoreModule {}