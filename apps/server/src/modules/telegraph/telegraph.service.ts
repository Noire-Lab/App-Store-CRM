import { AppConfig } from '@/common/config/app.config';
import { ConfigNames } from '@/common/types/config';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import axios from 'axios';

@Injectable()
export class TelegraphService {
  private readonly appConfig: AppConfig;
  constructor(private readonly configService: ConfigService) {
    const config = this.configService.getOrThrow<AppConfig>(ConfigNames.APP);
    this.appConfig = config;
  }

  async createPages(email: string) {
    try {
      const supportPage = await axios.post(this.appConfig.telegraphURL, {
        access_token: this.appConfig.telegraphAccessToken,
        title: 'Support',
        content: JSON.stringify([
          { tag: 'p', children: [email.toString()] },
        ]),
      });

      const privacyPage = await axios.post(this.appConfig.telegraphURL, {
        access_token: this.appConfig.telegraphAccessToken,
        title: 'Privacy Policy',
        content: JSON.stringify([
          { "tag": "p", "children": ["Protecting the privacy of our users at LV - Litle Verne is paramount to us. This Privacy Policy details the types of information we collect from our app users and the purpose behind it."] },
          { "tag": "h4", "children": ["Information Collection and Use"] },
          { "tag": "p", "children": ["We are committed to safeguarding the privacy of our service users. In order to enhance your experience, we collect personal information which is handled with the utmost care and security."] },
          { "tag": "p", "children": ["Our app utilizes third-party services to enhance its functionality and improve user experience. These third parties may have access to certain types of information for the purpose of performing these tasks on our behalf."] },
          {
            "tag": "ul",
            "children": [
              { "tag": "li", "children": ["Third-party analytics services to understand app usage and improve service offerings."] },
              { "tag": "li", "children": ["Advertisement services for displaying targeted ads."] },
              { "tag": "li", "children": ["Push notification services to send you alerts and updates."] }
            ]
          },
          { "tag": "h4", "children": ["Data Usage and Safety"] },
          { "tag": "p", "children": ["The data we collect serves multiple purposes in enhancing app performance, security, and personalized advertising. We ensure the security of your data with industry-standard protection measures but acknowledge that no method of transmission over the internet, or method of electronic storage, is 100% secure."] },
          { "tag": "h4", "children": ["Changes to This Privacy Policy"] },
          { "tag": "p", "children": ["Our Privacy Policy may change from time to time. We will post any privacy policy changes on this page and encourage you to review our policy periodically."] }
        ]),
      });

      return {
        supportLink: supportPage.data.result.url,
        privacyPolicyLink: privacyPage.data.result.url,
      };
    } catch (error) {
      throw new Error(`Failed to create Telegraph page: ${error.message}`);
    }
  }
}
