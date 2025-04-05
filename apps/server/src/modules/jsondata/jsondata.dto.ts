import { IsString } from 'class-validator';
import { JsonData } from 'prisma-package';

export class CreateJSONDataDto implements Pick<JsonData, 'content' | 'title'> {
  @IsString()
  title: string;

  @IsString()
  content: string;
}

export class UpdateJSONDataDto implements Pick<JsonData, 'content' | 'title'> {
  @IsString()
  title: string;

  @IsString()
  content: string;
}
