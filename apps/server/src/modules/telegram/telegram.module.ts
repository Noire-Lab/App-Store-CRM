import { Module } from "@nestjs/common";
import { TelegramService } from "./telegram.service";
import { TelegramController } from "./telegram.controller";
import { TelegramGroupsController } from "./telegram.groups.controller";

@Module({
  controllers: [TelegramController, TelegramGroupsController],
  providers: [TelegramService],
})
export class TelegramModule {}
