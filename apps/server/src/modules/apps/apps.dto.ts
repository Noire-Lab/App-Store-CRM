import { AnalyticsClicksSearchFormSchema } from '@crm/shared';
import { Transform, Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl
} from 'class-validator';
import {
  ApiAnswerType,
  ApiAnswerTypeAction,
  App,
  Country,
} from 'prisma-package';
import { z } from 'zod';

export class CreateAppDto
  implements Pick<App, 'apiKey' | 'apiLink' | 'name' | 'notes' | 'apiClickLink'>
{
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  apiKey: string;

  @IsUrl()
  apiLink: string;

  @IsUrl()
  apiClickLink: string;

  @IsOptional()
  @IsString()
  notes: string;
}

// implements z.infer<typeof UpdateAppFormSchema>
export class UpdateAppDto {
  @IsString()
  @IsOptional()
  name: string;

  @IsString()
  @IsOptional()
  notes: string;

  @IsUrl()
  @IsOptional()
  mainLink: string;

  @IsUrl()
  @IsOptional()
  appStoreLink: string;

  @IsString()
  apiKey: string;

  @IsUrl()
  apiLink: string;

  @IsBoolean()
  isAllGeoAllowed: boolean;

  @IsUrl()
  apiClickLink: string;

  @IsUrl()
  domain: string;

  @IsOptional()
  @IsArray()
  geo: Country[];

  @IsOptional()
  @IsArray()
  geoBlocked: Country[];

  @IsEnum(ApiAnswerType)
  apiAnswerType: ApiAnswerType;

  @IsOptional()
  @IsString()
  apiAnswerTypeJsonUser: string;

  @IsOptional()
  @IsString()
  apiAnswerTypeJsonModerator: string;

  @IsOptional()
  apiAnswerTypeLanding: string;

  @IsOptional()
  @IsEnum(ApiAnswerTypeAction)
  apiAnswerTypeAction: ApiAnswerTypeAction;

  @IsOptional()
  @IsString()
  apiAnswerTypeActionText: string;

  @IsOptional()
  @IsString()
  apiAnswerTypeActionRedirect: string;
}

export class AnalyticsQueryDto
  implements z.infer<typeof AnalyticsClicksSearchFormSchema>
{
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Transform(({ value }) => (isNaN(Number(value)) ? 0 : Number(value)))
  skip?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Transform(({ value }) => (isNaN(Number(value)) ? 20 : Number(value)))
  take?: number;

  @IsOptional()
  @IsString()
  provider?: string | undefined;

  @IsOptional()
  @IsBoolean()
  appleModerator?: boolean | undefined;

  @IsOptional()
  @IsBoolean()
  bot?: boolean | undefined;

  @IsOptional()
  @IsString()
  browser?: string | undefined;

  @IsOptional()
  @IsString()
  clickId?: string | undefined;

  @IsOptional()
  @IsString()
  country?: string | undefined;

  @IsOptional()
  @IsString()
  ip?: string | undefined;

  @IsOptional()
  @IsString()
  deviceModel?: string | undefined;

  @IsOptional()
  @IsString()
  deviceType?: string | undefined;
  
  @IsOptional()
  @IsString()
  os?: string | undefined;
}


export class GetAppsQuery {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  domain?: string;

  @IsOptional()
  @IsString()
  apiKey?: string;

  @IsOptional()
  @IsString()
  username?: string;

  @IsOptional()
  @IsDateString()
  startDate?: string;

  @IsOptional()
  @IsDateString()
  endDate?: string;

  @IsOptional()
  @IsString()
  sortBy?: string;

  @IsOptional()
  @IsEnum(['asc', 'desc'], { message: 'sortOrder must be "asc" or "desc"' })
  sortOrder?: 'asc' | 'desc';

  @IsOptional()
  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  linkedToCrm?: boolean;
}