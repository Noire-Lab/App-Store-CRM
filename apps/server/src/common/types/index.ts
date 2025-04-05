import { Prisma, PrismaClient, RoleAccess, User } from 'prisma-package';
import { DefaultArgs } from '@prisma/client/runtime/library';
import { Request } from 'express';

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
