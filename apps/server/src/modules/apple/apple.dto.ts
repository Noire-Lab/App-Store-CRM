import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
} from 'class-validator';
import {
  AppleAccount,
  AppleAccountStatus,
  AppStatusHistory,
  Prisma,
} from 'prisma-package';

export class CreateAppleAccountDto
  implements
    Omit<
      AppleAccount,
      | 'createdAt'
      | 'id'
      | 'updatedAt'
      | 'count'
      | 'status'
      | 'appsCount'
      | 'userId'
      | 'valid'
    >
{
  @IsString()
  teamId: string;
  @IsEmail()
  email: string;
  @IsString()
  password: string;
  @IsString()
  country: string;
  @IsString()
  flag: string;
  @IsString()
  iso2: string;
  @IsString()
  iso3: string;

  @IsOptional()
  @IsString()
  issuerId: string;
  @IsOptional()
  @IsString()
  keyId: string;
  @IsOptional()
  @IsString()
  privateKey: string;

  @IsOptional()
  @IsString()
  notes: string | null;
}

export class UpdateAppleAccountDto extends CreateAppleAccountDto {}

export class FindManyAppleAccountQuery
  implements Pick<AppleAccount, 'email' | 'status'>
{
  @IsOptional()
  @IsEmail()
  email: string;
  @IsEnum(AppleAccountStatus)
  status: AppleAccountStatus;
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

export class AppleAppNewStatusEvent {
  appStatusHistory: Prisma.AppStatusHistoryGetPayload<{
    include: {
      app: true;
    };
  }>;
  userId: string;
  constructor(
    userId: string,
    appStatusHistory: Prisma.AppStatusHistoryGetPayload<{
      include: {
        app: true;
      };
    }>,
  ) {
    this.userId = userId;
    this.appStatusHistory = appStatusHistory;
  }
}
