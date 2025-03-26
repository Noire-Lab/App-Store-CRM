import { Module } from "@nestjs/common";
import { JSONDataService } from "./jsondata.service";
import { JSONDataController } from "./jsondata.controller";

@Module({
  imports: [],
  controllers: [JSONDataController],
  providers: [JSONDataService],
  exports: []
})
export class JSONDataModule {}
