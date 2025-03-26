import { IsString } from 'class-validator';

export class AppStoreTokenDto {
  @IsString()
  issuerId: string;
  @IsString()
  keyId: string;
  @IsString()
  privateKey: string;
}

export class PushNotificationDto {
  @IsString()
  deviceToken: string;
  @IsString()
  alert: string;
  @IsString()
  badge: number;
  @IsString()
  sound: string;
  @IsString()
  bundleId: string;
}
