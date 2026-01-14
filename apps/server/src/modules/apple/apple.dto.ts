import {
  IsBoolean,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNumber,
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

export class ApnsPushDto {
  @IsString()
  @IsNotEmpty()
  deviceToken: string;

  @IsNumber()
  @IsOptional()
  badge?: number;

  @IsString()
  sound: string;

  @IsString()
  bundleId: string;

  @IsString()
  @IsNotEmpty()
  alert: string; // Текст уведомления
  
  @IsString()
  @IsNotEmpty()
  teamId: string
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

// export class ApnsPushDto {
//   @IsString()
//   @IsNotEmpty()
//   deviceToken: string; // Токен устройства (например, из Firebase)

//   @IsString()
//   @IsNotEmpty()
//   message: string; // Текст уведомления

//   @IsOptional()
//   badge?: number; // Число для бейджа (опционально)

//   @IsOptional()
//   customData?: Record<string, any>; // Доп. данные (например, { "link": "app://screen/profile" })
// }