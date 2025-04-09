import {
  Body,
  Controller,
  Get,
  HttpStatus,
  Param,
  Post,
  Res,
} from '@nestjs/common';
import { AppStoreService } from './apple.appstore.service';
import { Response } from 'express';
import { Public } from '@/common/decorators/public.decorator';
import { AppStoreTokenDto } from '@/common/types/dto';
import { AppResponse } from '@crm/shared';

const a = {
  issuerId: `63c4321a-9d6b-4ede-b810-d46bd81cc00d`,
  keyId: `U9KFPYC8H2`,
  privateKey: `-----BEGIN PRIVATE KEY-----
MIGTAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBHkwdwIBAQQgm/hThk5+iZcfZ7II
TUbvh+e8vEOiA1SHRZ5cDfel1nmgCgYIKoZIzj0DAQehRANCAARNfP0eWN1YS78k
GlB4QLvQlKVMW7dSKdFEdI1oYx5HAk/BNGXL1OYdfROmHGn3ZN9w7R4I2C2619/x
ygVo3+CV
-----END PRIVATE KEY-----`,
  teamId: 'F844P84HCP',
};
@Controller('appstore')
export class AppStoreController {
  constructor(private readonly appstoreService: AppStoreService) {}

  @Public()
  @Get()
  async findAllApps(@Res() res: Response, @Body() body: AppStoreTokenDto) {
    try {
      const data = await this.appstoreService.findAllApps(body);
      res.status(HttpStatus.OK).json(new AppResponse(true, data));
    } catch (error) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error.message));
    }
  }

  @Public()
  @Post(':bundleId')
  async findByBundleId(
    @Param('bundleId') id: string,
    @Res() res: Response,
    @Body() body: AppStoreTokenDto,
  ) {
    try {
      const data = await this.appstoreService.findByBundleId(id, body);

      res.status(HttpStatus.OK).json(new AppResponse(true, data));
    } catch (error) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error.message));
    }
  }

  @Public()
  @Get('certificates')
  async getCertificates(@Res() res: Response, @Body() body: AppStoreTokenDto) {
    try {
      const data = await this.appstoreService.getCertificates(body);
      res.status(HttpStatus.OK).json(new AppResponse(true, data));
    } catch (error) {
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error.message));
    }
  }
  // FINISH
  
  // @Public()
  // @Get('installs')
  // async findInstallsByApp(
  //   @Res() res: Response,
  //   @Body() body: AppStoreTokenDto,
  // ) {
  //   try {
  //     // const data = await this.appstoreService.setAppMetaData(a);

  //     // res.status(HttpStatus.OK).json(data);
  //   } catch (error) {
  //     console.log(error, 'error')
  //     res
  //       .status(HttpStatus.INTERNAL_SERVER_ERROR)
  //       .json(new AppResponse(false, undefined, error.message));
  //   }
  // }

  // @Post('push')
  // async push(
  //   @Res() res: Response,
  //   @Body()
  //   body: PushNotificationDto & AppStoreTokenDto,
  // ) {
  //   await this.appstoreService.sendPushNotification(body);

  //   res.status(HttpStatus.OK).send();
  // }
}
