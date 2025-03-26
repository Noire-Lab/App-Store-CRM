import { IsString } from 'class-validator';
import { JSONData } from 'prisma-package';

export class CreateJSONDataDto implements Pick<JSONData, 'content' | 'title'> {
  @IsString()
  title: string;

  @IsString()
  content: string;
}

export class UpdateJSONDataDto implements Pick<JSONData, 'content' | 'title'> {
  @IsString()
  title: string;

  @IsString()
  content: string;
}
