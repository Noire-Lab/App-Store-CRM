import { AppConfig } from '@/common/config/app.config';
import { ConfigNames } from '@/common/types/config';
import { AppStoreTokenDto } from '@/common/types/dto';
import { generateAppleToken } from '@/common/utils/hash';
import { CounterNames, getLatestAppStatus } from '@crm/shared';
import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import {
  AppleAccountStatus,
  AppStatus,
  Prisma,
} from 'prisma-package';
import { AppsService } from '../apps/apps.service';
import { PrismaService } from '../prisma/prisma.service';
import { AppStoreService } from './apple.appstore.service';
import {
  AppleAppNewStatusEvent,
  CreateAppleAccountDto,
  FindManyAppleAccountQuery,
} from './apple.dto';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { Cron } from '@nestjs/schedule';
import { AppleAppStatus } from './apple.types';

@Injectable()
export class AppleAccountService {
  private readonly config: AppConfig;
  private readonly logger = new Logger(AppleAccountService.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly configService: ConfigService,
    private readonly appStoreService: AppStoreService,
    private readonly eventEmitter: EventEmitter2,
  ) {
    const config = this.configService.getOrThrow<AppConfig>(ConfigNames.APP);
    this.config = config;
  }


  // @Cron('*/5 * * * * *')
  // async test() {
  //   this.logger.debug('Every 5 sec');
  //   const t = await this.prisma.appStatusHistory.findFirst({
  //     include: { app: true },
  //   });

  //   if (t) {
  //     this.eventEmitter.emit(
  //       AppleAppStatus.NEW,
  //       new AppleAppNewStatusEvent('67edc01ae767414fbb91a765', t),
  //     );
  //   }
  // }

  // @Cron('0 */10 * * * *')
  // async updateEveryAccountAppsStatus() {
  //   const appleAccounts = await this.prisma.appleAccount.findMany({
  //     where: {
  //       valid: true,
  //     },
  //   });

  //   await Promise.all(
  //     appleAccounts.map(async (appleAccount) => {
  //       if (
  //         !!appleAccount.privateKey &&
  //         !!appleAccount.keyId &&
  //         !!appleAccount.issuerId
  //       ) {
  //         const appStoreApps =
  //           await this.appStoreService.findAllAppsWithStatusAndUpsert(
  //             appleAccount.userId,
  //             appleAccount.id,
  //             appleAccount as AppStoreTokenDto,
  //           );

  //         const updatedAppleAccount = await this.prisma.appleAccount.update({
  //           where: { id: appleAccount.id },
  //           data: { appsCount: appStoreApps.count },
  //           include: { app: true },
  //         });

  //         await Promise.all(
  //           updatedAppleAccount.app.map(async (app) => {
  //             const statuses = await this.prisma.appStatusHistory.findMany({
  //               where: { appId: app.id },
  //               include: {
  //                 app: { include: { appleAccount: true } },
  //               },
  //             });

  //             const latestStatus = getLatestAppStatus<
  //               Prisma.AppStatusHistoryGetPayload<{
  //                 include: {
  //                   app: true;
  //                 };
  //               }>
  //             >(statuses);

  //             if (
  //               latestStatus?.id &&
  //               latestStatus?.id !== app.latestAppStatusHistoryId
  //             ) {
  //               this.eventEmitter.emit(
  //                 AppleAppStatus.NEW,
  //                 new AppleAppNewStatusEvent(appleAccount.userId, latestStatus),
  //               );
  //             }
  //           }),
  //         );
  //       }
  //     }),
  //   );
  // }

  async upsert(userId: string, dto: CreateAppleAccountDto, id?: string) {
    const loginWithApple = dto.issuerId && dto.keyId && dto.privateKey;
    const { count } = await this.upsertCounter('ACCOUNT', 'increment', 1);
    if (!count)
      throw new InternalServerErrorException('Account count upsert Error!');

    let status: AppleAccountStatus | undefined;
    let appStoreApps: { count: number } | undefined;
    let validation: { isValid: boolean; error?: string } | undefined;

    if (loginWithApple) {
      validation = await this.isAccountValid(dto);
      if (!validation.isValid) throw new BadRequestException(validation.error);
      status = 'inWork';
    }

    const where = id ? { id } : { email: dto.email };
    const appleAccount = await this.prisma.appleAccount.upsert({
      where,
      update: {
        ...dto,
        count,
        status,
        valid: validation?.isValid ?? false,
        userId,
      },
      create: {
        ...dto,
        count,
        status,
        valid: validation?.isValid ?? false,
        userId,
      },
    });

    if (!appleAccount) {
      throw new InternalServerErrorException('Account create Error!');
    }

    if (validation?.isValid) {
      appStoreApps = await this.appStoreService.findAllAppsWithStatusAndUpsert(
        userId,
        appleAccount.id,
        dto,
      );

      if (!appStoreApps) {
        throw new InternalServerErrorException('Fetch Account apps Error!');
      }

      await this.prisma.appleAccount.update({
        where: { id: appleAccount.id },
        data: { appsCount: appStoreApps.count },
      });
    }

    this.logger.debug('Apple account:', appleAccount);
    this.logger.debug('App Store apps:', appStoreApps);

    return appleAccount;
  }

  async find(id: string) {
    return this.prisma.appleAccount.findUnique({
      where: { id },
      include: { app: true },
    });
  }

  async findMany({ email, status }: FindManyAppleAccountQuery) {
    const where: Prisma.AppleAccountWhereInput = {};
    if (email) where.email = { contains: email, mode: 'insensitive' };
    if (status) where.status = { equals: status };

    return this.prisma.appleAccount.findMany({
      where,
      include: { app: true },
    });
  }

  async delete(id: string) {
    await this.prisma.$transaction([
      this.prisma.clickAnalytic.deleteMany({
        where: { app: { appleAccountId: id } },
      }),
      this.prisma.appStatusHistory.deleteMany({
        where: { app: { appleAccountId: id } },
      }),
      this.prisma.country.deleteMany({
        where: { app: { appleAccountId: id } },
      }),
      this.prisma.countryBlocked.deleteMany({
        where: { app: { appleAccountId: id } },
      }),
      this.prisma.app.deleteMany({
        where: { appleAccountId: id },
      }),
      this.prisma.appleAccount.delete({
        where: { id },
      }),
    ]);
  }

  async isAccountValid(
    dto: AppStoreTokenDto,
  ): Promise<{ isValid: boolean; error?: string }> {
    const token = generateAppleToken(dto);
    const url = 'https://api.appstoreconnect.apple.com/v1/apps';

    try {
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return {
        isValid: response.status < 400,
      };
    } catch (error) {
      return {
        isValid: false,
        error: error.message,
      };
    }
  }

  private async upsertCounter(
    name: CounterNames<AppStatus> = 'ACCOUNT',
    type: 'increment' | 'decrement' = 'increment',
    by: number = 1,
  ) {
    const countUpdate: any = {};
    if (type === 'decrement') {
      countUpdate.decrement = by;
    }
    if (type === 'increment') {
      countUpdate.increment = by;
    }
    return this.prisma.counter.upsert({
      where: { name },
      update: { count: countUpdate },
      create: { name, count: by },
    });
  }
}
