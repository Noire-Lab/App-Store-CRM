import { Transform } from 'class-transformer';
import { IsNumber, IsOptional, Max, Min } from 'class-validator';

export class PaginationDto {
  @Transform(({ value }) => +value)
  @IsNumber()
  @IsOptional()
  @Min(0)
  skip?: number;

  @Transform(({ value }) => +value)
  @IsNumber()
  @Max(36)
  @IsOptional()
  take?: number;
}
