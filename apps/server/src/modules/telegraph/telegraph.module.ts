import { Module } from "@nestjs/common";
import { TelegraphController } from "./telegraph.controller";
import { TelegraphService } from "./telegraph.service";
import { AppleModule } from "../apple/apple.module";

@Module({
  imports: [AppleModule],
  controllers: [TelegraphController],
  providers: [TelegraphService],
})
export class TelegraphModule {}
