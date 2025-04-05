import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import axios from 'axios';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { generateAppleToken } from '@/common/utils/hash';
import { AppStoreTokenDto } from '@/common/types/dto';
import { formatIconUrl, getNewestBuild } from '@/common/utils/helpers';
import { PrismaService } from '../prisma/prisma.service';
import { getLatestAppStatus } from '@crm/shared';

@Injectable()
export class AppStoreService {
  private readonly logger = new Logger(AppStoreService.name);
  constructor(
    private readonly prisma: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async request(url: string, token: string) {
    try {
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      throw new Error(error);
    }
  }

  async findAllApps(dto: AppStoreTokenDto): Promise<unknown[]> {
    const token = generateAppleToken(dto);
    const url =
      'https://api.appstoreconnect.apple.com/v1/apps?include=builds,appStoreVersions';
    return this.request(url, token);
  }

  async findByBundleId(bundleId: string, dto: AppStoreTokenDto) {
    const token = generateAppleToken(dto);
    const url = `https://api.appstoreconnect.apple.com/v1/apps?filter[bundleId]=${bundleId}&include=appStoreVersions`;
    return this.request(url, token);
  }

  async getCertificates(dto: AppStoreTokenDto) {
    const token = generateAppleToken(dto);
    const url = 'https://api.appstoreconnect.apple.com/v1/certificates';

    try {
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      throw new Error(error);
    }
  }

  async findAllAppsWithStatusAndUpsert(
    userId: string,
    appleAccountId: string,
    dto: AppStoreTokenDto,
  ) {
    const token = generateAppleToken(dto);
    const url =
      'https://api.appstoreconnect.apple.com/v1/apps?include=builds,appStoreVersions';
    const apps = await this.request(url, token);

    if (!apps) {
      throw new InternalServerErrorException('Fetch Account apps Error!');
    }

    const upsertApps = await Promise.all(
      apps.data.map(async (app) => {
        const appStoreId: string = app.id!;
        const name: string = app.attributes.name!;
        const bundleId: string = app.attributes.bundleId!;
        const primaryLocale: string = app.attributes.primaryLocale!;
        const builds: any[] = app.relationships.builds.data.map(
          ({ type, id }) => {
            const appBuild = apps.included.find(
              (candidate) => candidate.type === type && id === candidate.id,
            );

            return appBuild;
          },
        );

        const newestBuild = getNewestBuild(builds);
        const icon = newestBuild
          ? formatIconUrl(newestBuild.attributes.iconAssetToken)
          : null;

        // CREATE APP IN PRISMA
        const payload = {
          name,
          userId,
          bundleId,
          icon,
          primaryLocale,
          appleAccountId,
          appStoreId,
        };

        const createdApp = await this.prisma.app.upsert({
          where: { name },
          create: { ...payload },
          update: { ...payload },
        });

        this.logger.debug('Created app:', createdApp);

        if (app.relationships.appStoreVersions?.data?.length) {
          await Promise.all(
            app.relationships.appStoreVersions.data.map(
              async ({ type, id }) => {
                const appStatus = apps.included.find(
                  (candidate) => candidate.type === type && id === candidate.id,
                );

                if (!appStatus) {
                  this.logger.debug(
                    `No appStatus found for type: ${type}, id: ${id}`,
                  );
                  return;
                }

                const payload = {
                  appStoreId,
                  statusId: appStatus.id!,
                  appId: createdApp.id,
                  versionString: appStatus.attributes.versionString!,
                  createdDate: appStatus.attributes.createdDate!,
                  appStoreState: appStatus.attributes.appStoreState!,
                  appVersionState: appStatus.attributes.appVersionState!,
                };

                const appStatusHistory =
                  await this.prisma.appStatusHistory.upsert({
                    where: { statusId: appStatus.id! },
                    create: payload,
                    update: payload,
                  });

                this.logger.debug(
                  'App Status History object:',
                  appStatusHistory,
                );

                return appStatusHistory;
              },
            ),
          );
          const appStatusHistory = await this.prisma.appStatusHistory.findMany({
            where: { appId: createdApp.id },
          });
          const latestStatus = getLatestAppStatus(appStatusHistory);
          const updatedApp = await this.prisma.app.update({
            where: { name },
            data: { latestAppStatusHistoryId: latestStatus?.id },
          });
        }

        return createdApp;
      }),
    );

    return {
      count: apps.data.length ?? 0,
      apps: upsertApps,
    };
  }
}

//   return [];
//   // 'https://api.appstoreconnect.apple.com/v1/apps?include=appStoreVersions';
//   // 'https://api.appstoreconnect.apple.com/v1/appStoreVersions/f5999052-f128-488d-8001-a7da77cd705c/build';
//   // 'https://api.appstoreconnect.apple.com/v1/apps?include=appStoreVersions';
//   // 'https://api.appstoreconnect.apple.com/v1/builds';
//   // 'https://api.appstoreconnect.apple.com/v1/builds/17b3033a-5dd2-46d3-ab9f-51374914ce4a/appStoreVersion';
//   //  https://api.appstoreconnect.apple.com/v1/appStoreVersions/f5999052-f128-488d-8001-a7da77cd705c/build
// }
// 'https://api.appstoreconnect.apple.com/v1/apps?fields[builds]=iconAssetToken';

// 'https://api.appstoreconnect.apple.com/v1/appStoreVersions/f5999052-f128-488d-8001-a7da77cd705c/build';
// 'https://api.appstoreconnect.apple.com/v1/apps?include=appStoreVersions';
// 'https://api.appstoreconnect.apple.com/v1/builds';
// 'https://api.appstoreconnect.apple.com/v1/builds/17b3033a-5dd2-46d3-ab9f-51374914ce4a/appStoreVersion';
// https://api.appstoreconnect.apple.com/v1/appStoreVersions/f5999052-f128-488d-8001-a7da77cd705c/build
