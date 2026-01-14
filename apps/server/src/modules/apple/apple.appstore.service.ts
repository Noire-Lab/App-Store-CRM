import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import axios, { AxiosRequestConfig, AxiosStatic } from 'axios';
import { generateAppleToken } from '@/common/utils/hash';
import { AppStoreTokenDto } from '@/common/types/dto';
import { formatIconUrl, getNewestBuild } from '@/common/utils/helpers';
import { PrismaService } from '../prisma/prisma.service';
import { getLatestAppStatus } from '@crm/shared';
import { Notification, ApnsClient, PushType } from 'apns2';
import { ApnsPushDto } from './apple.dto';
import { AppStatus } from 'prisma-package';
import { readFileSync } from 'fs';
import * as fs from 'fs';
import * as crypto from 'crypto';
import * as forge from 'node-forge';

const ci = {
  issuerId: `6d079b1f-a595-466c-b405-68a52aa84894`,
  keyId: `SPW673586D`,
  privateKey: `-----BEGIN PRIVATE KEY-----
MIGTAgEAMBMGByqGSM49AgEGCCqGSM49AwEHBHkwdwIBAQQgFAlWzK8B13q0GlYG
ogryA96zZCIFq8ZRVbu7eUec48WgCgYIKoZIzj0DAQehRANCAARHy5c8quq6HkxE
BCMi0XHLFotFluorOsKdBShCNjRShHXzWe5CAZmCepC6X4Y7ZrMMF6rwNOWYXMx1
7H3mdTBa
-----END PRIVATE KEY-----`,
  vendorId: '93338844',
  teamId: 'YLH4738CXV',
};

@Injectable()
export class AppStoreService {
  private readonly logger = new Logger(AppStoreService.name);
  constructor(private readonly prisma: PrismaService) {}

  async createPushCertificate(dto: AppStoreTokenDto) {
    const token = generateAppleToken(dto);
    // 1. Читаем CSR файл и кодируем в base64
    const csr = fs.readFileSync('APNs.csr', 'utf8');
    const base64CSR = Buffer.from(csr).toString('base64');

    // 2. Формируем запрос
    const url = 'https://api.appstoreconnect.apple.com/v1/certificates';

    const data = {
      data: {
        type: 'certificates',
        attributes: {
          certificateType: 'APPLE_PUSH_SERVICES', // Для продакшена
          csrContent: base64CSR,
        },
      },
    };

    // 3. Отправляем запрос

    return this.request(token, { url, data });
  }

  generateCSR(): { csr: string; privateKey: string } {
    // Генерация ключевой пары
    const keys = forge.pki.rsa.generateKeyPair(2048);
    const privateKey = forge.pki.privateKeyToPem(keys.privateKey);

    // Создание CSR
    const csr = forge.pki.createCertificationRequest();
    csr.publicKey = keys.publicKey;
    csr.setSubject([
      { name: 'commonName', value: 'APNs Certificate' },
      { name: 'emailAddress', value: 'your-email@example.com' },
    ]);

    // Подпись CSR
    csr.sign(keys.privateKey);

    // Проверка CSR
    if (!csr.verify()) {
      throw new Error('Failed to verify CSR');
    }

    return {
      csr: forge.pki.certificationRequestToPem(csr),
      privateKey,
    };
  }

  async request(token: string, config: AxiosRequestConfig) {
    try {
      const response = await axios.request({
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          ...config.headers,
        },
        ...config,
      });

      return response.data;
    } catch (error) {
      this.logger.error(
        'Request failed',
        error.response?.data || error.message,
      );
      throw new Error(error.response?.data?.detail || error.message);
    }
  }

  async findInstallsByApp(dto: AppStoreTokenDto) {
    const token = generateAppleToken(dto);
    const url =
      'https://api.appstoreconnect.apple.com/v1/salesReports?filter[reportType]=INSTALLS&filter[frequency]=YEARLY&filter[reportSubType]=SUMMARY_TERRITORY';
    return this.request(token, { url });
  }

  async getAppInfosIDsByAppId(
    id: string,
    dto: AppStoreTokenDto,
  ): Promise<string[]> {
    const token = generateAppleToken(dto);
    const url = `https://api.appstoreconnect.apple.com/v1/apps/${id}/appInfos`;

    try {
      const response = await this.request(token, { url });
      if (!response.data || !Array.isArray(response.data)) {
        this.logger.warn(`No appInfos data found for appId=${id}`);
        return [];
      }
      return response.data.map((appInfo) => appInfo.id);
    } catch (error) {
      this.logger.error(`Failed to get appInfos for appId=${id}`, error);
      throw new Error(`Failed to fetch appInfos: ${error.message}`);
    }
  }

  async setAppMetaData(
    id: string,
    dto: AppStoreTokenDto,
    attributes: {
      privacyPolicyUrl: string;
      supportUrl: string;
    },
  ) {
    const token = generateAppleToken(dto);
    const appInfosIDs = await this.getAppInfosIDsByAppId(id, dto);
    console.log(appInfosIDs, 'result of appInfosIDs');

    await Promise.all(
      appInfosIDs.map(async (id) => {
        const url = `https://api.appstoreconnect.apple.com/v1/appInfos/${id}`;

        const result = await this.request(token, {
          url,
          method: 'PATCH',
          data: {
            data: {
              id,
              type: 'appInfos',
              attributes,
            },
          },
        });
      }),
    );
  }

  async findAllApps(dto: AppStoreTokenDto): Promise<unknown[]> {
    const token = generateAppleToken(dto);
    const url =
      'https://api.appstoreconnect.apple.com/v1/apps?include=builds,appStoreVersions';
    return this.request(token, { url });
  }

  async findByBundleId(bundleId: string, dto: AppStoreTokenDto) {
    const token = generateAppleToken(dto);
    const url = `https://api.appstoreconnect.apple.com/v1/apps?filter[bundleId]=${bundleId}&include=appStoreVersions`;
    return this.request(token, { url });
  }

  async getSalesReports(vendorId: string, dto: AppStoreTokenDto) {
    const token = generateAppleToken(dto);
    const reportDate = '2025'; // Дата начала периода отчета
    // const url = `https://api.appstoreconnect.apple.com/v1/financeReports?filter[reportType]=FINANCIAL&filter[vendorNumber]=${vendorId}&filter[reportDate]=2025-04&filter[regionCode]=WW`;
    const url = `https://api.appstoreconnect.apple.com/v1/salesReports?filter[reportType]=INSTALLS&filter[reportSubType]=SUMMARY&filter[frequency]=YEARLY&filter[vendorNumber]=${vendorId}&filter[reportDate]=${reportDate}`; // const url = `https://api.appstoreconnect.apple.com/v1/analyticsReports?filter[frequency]=DAILY&filter[metric]=installs&filter[platform]=IOS`;

    return this.request(token, { url });
  }

  async findAllAppsWithStatusAndUpsert(
    userId: string,
    appleAccountId: string,
    dto: AppStoreTokenDto,
  ) {
    const token = generateAppleToken(dto);
    const url =
      'https://api.appstoreconnect.apple.com/v1/apps?include=builds,appStoreVersions';
    const apps = await this.request(token, { url });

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
        const appStoreLink = `https://apps.apple.com/app/id${appStoreId}`;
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
          appStoreLink,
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
                  appStoreState: AppStatus[
                    appStatus.attributes.appStoreState!
                  ] as AppStatus,
                  appVersionState:
                    AppStatus[appStatus.attributes.appVersionState!],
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

// async sendPushNotification(
//   dto: ApnsPushDto & AppStoreTokenDto,
// ): Promise<void> {
//   console.log(dto.deviceToken, 'deviceToken');
//   const signingKey = readFileSync(`${process.cwd()}/AuthKey_SPW673586D.p8`);
//   try {
//     const client = new ApnsClient({
//       // host: 'api.sandbox.push.apple.com',
//       team: 'YLH4738CXV',
//       keyId: c.keyId,
//       signingKey: c.privateKey,
//       defaultTopic: 'com.pushtest123.test',
//     });

//     const bn = new Notification(dto.deviceToken, {
//       badge: 0,
//       type: PushType.alert,
//       alert: 'Hello, World',
//       // topic: 'com.pushtest123.test', // <-- очень важно: устанавливает тему (bundleId)
//       sound: 'default',
//     });
//     await client.send(bn);
//   } catch (e) {
//     this.logger.error(e.message);
//   }
// }
