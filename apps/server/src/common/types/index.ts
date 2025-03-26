import { Prisma, PrismaClient, RoleAccess, User } from 'prisma-package';
import { DefaultArgs } from '@prisma/client/runtime/library';
import { Transform } from 'class-transformer';
import { IsNumber, IsOptional, Max, Min } from 'class-validator';
import { Request } from 'express';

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

export interface PrismaInterface
  extends Omit<
    PrismaClient<Prisma.PrismaClientOptions, never, DefaultArgs>,
    '$connect' | '$disconnect' | '$on' | '$transaction' | '$use' | '$extends'
  > {}

export interface SeedInterface {
  plant(prisma?: PrismaInterface): Promise<any>;
}

export type TokenPayload = {
  userId: string;
  role: RoleAccess;
};

export type GuardedRequest = Request & { user: TokenPayload };
