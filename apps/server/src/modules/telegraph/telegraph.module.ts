import { Module } from "@nestjs/common";
import { TelegraphController } from "./telegraph.controller";
import { TelegraphService } from "./telegraph.service";

@Module({
  controllers: [TelegraphController],
  providers: [TelegraphService],
})
export class TelegraphModule {}
