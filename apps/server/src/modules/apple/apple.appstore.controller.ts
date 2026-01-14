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
import { ApnsPushDto } from './apple.dto';

// const a = {
//   issuerId: `63c4321a-9d6b-4ede-b810-d46bd81cc00d`,
//   keyId: `U9KFPYC8H2`,
//   privateKey: `-----BEGIN PRIVATE KEY-----
// MIGTAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBHkwdwIBAQQgm/hThk5+iZcfZ7II
// TUbvh+e8vEOiA1SHRZ5cDfel1nmgCgYIKoZIzj0DAQehRANCAARNfP0eWN1YS78k
// GlB4QLvQlKVMW7dSKdFEdI1oYx5HAk/BNGXL1OYdfROmHGn3ZN9w7R4I2C2619/x
// ygVo3+CV
// -----END PRIVATE KEY-----`,
//   teamId: 'F844P84HCP',
// };

// const b = {
//   issuerId: `ad6c5245-7c62-4761-96c7-4cd722b72093`,
//   keyId: `26CTZJ52BH`,
//   privateKey: `-----BEGIN PRIVATE KEY-----
// MIGTAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBHkwdwIBAQQgnYUnf9SxBVM/jL/x
// IjviIvIDO8zEHw4CBQB/buOY4NKgCgYIKoZIzj0DAQehRANCAATbU3SD3mAAaiBL
// hk979Pe7XEV4Fh3JATHV0rI3V7CY9b7aPDBlUWf1nHU2L0kNY10u+x2Unt0pkmOE
// 53ofFxBI
// -----END PRIVATE KEY-----`,
//   // teamId: '33ATLS43T2',
//   // vendorId: '93358107'
// };

const c = {
  issuerId: `6d079b1f-a595-466c-b405-68a52aa84894`,
  keyId: `SPW673586D`,
  privateKey: `-----BEGIN PRIVATE KEY-----
MIGTAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBHkwdwIBAQQgFAlWzK8B13q0GlYG
ogryA96zZCIFq8ZRVbu7eUec48WgCgYIKoZIzj0DAQehRANCAARHy5c8quq6HkxE
BCMi0XHLFotFluorOsKdBShCNjRShHXzWe5CAZmCepC6X4Y7ZrMMF6rwNOWYXMx1
7H3mdTBa
-----END PRIVATE KEY-----`,
  vendorId: '93338844',
  teamId: 'YLH4738CXV',
};

@Controller('appstore')
export class AppStoreController {
  constructor(private readonly appstoreService: AppStoreService) {}

  @Public()
  @Post('push')
  async sendPush(
    @Res() res: Response,
    @Body() body: ApnsPushDto & AppStoreTokenDto,
  ) {
    // await this.appstoreService.createPushCertificate(body);

    res.status(HttpStatus.OK).send();
  }

  // @Public()
  // @Post('push')
  // async sendPush(
  //   @Res() res: Response,
  //   @Body() body: ApnsPushDto & AppStoreTokenDto,
  // ) {
  //   // console.log(body, 'body')
  //   await this.appstoreService.sendPushNotification(body);

  //   res.status(HttpStatus.OK).send();
  // }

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

  // FINISH

  @Public()
  @Get('installs')
  async findInstallsByApp(
    @Res() res: Response,
    @Body() body: AppStoreTokenDto,
  ) {
    try {
      const data = await this.appstoreService.getSalesReports('93338844', c);

      res.status(HttpStatus.OK).json(data);
    } catch (error) {
      console.log(error, 'error');
      res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error.message));
    }
  }
}
