import { IsString } from 'class-validator';

export class AppStoreTokenDto {
  @IsString()
  issuerId: string;
  @IsString()
  keyId: string;
  @IsString()
  privateKey: string;
}
