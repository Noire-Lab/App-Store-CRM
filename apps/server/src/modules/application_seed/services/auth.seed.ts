import { Injectable } from '@nestjs/common';
import { PrismaInterface, SeedInterface } from '@/common/types';
import { Prisma, RoleAccess } from 'prisma-package';
import { AppConfig } from '@/common/config/app.config';
import { ConfigService } from '@nestjs/config';
import { ConfigNames } from '@/common/types/config';
import { generateHashFromString } from '@/common/utils/hash';

@Injectable()
export class AuthSeed implements SeedInterface {
  private readonly _list: Prisma.UserCreateInput[] = seed;
  private readonly _appConfig: AppConfig;

  constructor(private readonly _configService: ConfigService) {
    this._appConfig = this._configService.getOrThrow<AppConfig>(ConfigNames.APP);
  }

  async plant(prisma: PrismaInterface) {
    await this._fill(prisma);
  }

  private async _fill(prisma: PrismaInterface) {
    for (const user of this._list) {
      const isExists = await prisma.user.findUnique({
        where: { email: user.email },
      });

      if (!isExists) {
        const hashedPassword = await generateHashFromString(
          user.password,
          this._appConfig.bcryptSalt
        );

        await prisma.user.create({
          data: {
            ...user,
            password: hashedPassword,
          },
        });
      }
    }
  }
}

export const seed: Prisma.UserCreateInput[] = [
  {
    email: '1@mail.com',
    role: RoleAccess.ADMIN,
    password: '1',
  },
];
