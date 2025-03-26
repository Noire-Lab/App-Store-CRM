import { IsUrl } from 'class-validator';

export class CreateDomainDto {
  @IsUrl()
  url: string;
}
