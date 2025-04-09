import { AppConfig } from '@/common/config/app.config';
import { ConfigNames } from '@/common/types/config';
import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';
import { AppStoreService } from '../apple/apple.appstore.service';
import { PrismaService } from '../prisma/prisma.service';
import { AppStoreTokenDto } from '@/common/types/dto';

@Injectable()
export class TelegraphService {
  private readonly config: AppConfig;
  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
    private readonly appStoreService: AppStoreService,
  ) {
    this.config = this.configService.getOrThrow<AppConfig>(ConfigNames.APP);
  }

  async createPages(email: string) {
    try {
      const supportPage = await axios.post(this.config.telegraphURL, {
        access_token: this.config.telegraphAccessToken,
        title: 'Support',
        content: JSON.stringify([{ tag: 'p', children: [email.toString()] }]),
      });

      const privacyPage = await axios.post(this.config.telegraphURL, {
        access_token: this.config.telegraphAccessToken,
        title: 'Privacy Policy',
        content: JSON.stringify([
          {
            tag: 'p',
            children: [
              'Protecting the privacy of our users at LV - Litle Verne is paramount to us. This Privacy Policy details the types of information we collect from our app users and the purpose behind it.',
            ],
          },
          { tag: 'h4', children: ['Information Collection and Use'] },
          {
            tag: 'p',
            children: [
              'We are committed to safeguarding the privacy of our service users. In order to enhance your experience, we collect personal information which is handled with the utmost care and security.',
            ],
          },
          {
            tag: 'p',
            children: [
              'Our app utilizes third-party services to enhance its functionality and improve user experience. These third parties may have access to certain types of information for the purpose of performing these tasks on our behalf.',
            ],
          },
          {
            tag: 'ul',
            children: [
              {
                tag: 'li',
                children: [
                  'Third-party analytics services to understand app usage and improve service offerings.',
                ],
              },
              {
                tag: 'li',
                children: [
                  'Advertisement services for displaying targeted ads.',
                ],
              },
              {
                tag: 'li',
                children: [
                  'Push notification services to send you alerts and updates.',
                ],
              },
            ],
          },
          { tag: 'h4', children: ['Data Usage and Safety'] },
          {
            tag: 'p',
            children: [
              'The data we collect serves multiple purposes in enhancing app performance, security, and personalized advertising. We ensure the security of your data with industry-standard protection measures but acknowledge that no method of transmission over the internet, or method of electronic storage, is 100% secure.',
            ],
          },
          { tag: 'h4', children: ['Changes to This Privacy Policy'] },
          {
            tag: 'p',
            children: [
              'Our Privacy Policy may change from time to time. We will post any privacy policy changes on this page and encourage you to review our policy periodically.',
            ],
          },
        ]),
      });

      return {
        supportUrl: supportPage.data.result.url as string,
        privacyPolicyUrl: privacyPage.data.result.url as string,
      };
    } catch (error) {
      throw new Error(`Failed to create Telegraph page: ${error.message}`);
    }
  }

  async createPagesAndSetAppMetaData(appStoreId: string, email: string) {
    const links = await this.createPages(email);
    // const app = await this.prisma.app.findUnique({
    //   where: {
    //     appStoreId,
    //   },
    //   include: {
    //     appleAccount: true,
    //   },
    // });
    // console.log(app, 'app')

    // if (!app?.appleAccount) {
    //   throw new BadRequestException('Apple Account not found.');
    // }

    // await this.appStoreService.setAppMetaData(
    //   appStoreId,
    //   app.appleAccount as AppStoreTokenDto,
    //   links,
    // );

    return links;
  }
}
