import { Injectable, Logger } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import axios from 'axios';
import { AppStoreTokenDto, PushNotificationDto } from './appstore.dto';

@Injectable()
export class AppStoreService {
  private readonly logger = new Logger(AppStoreService.name);
  private readonly apnsHost = 'sandbox.push.apple.com:443'; // Используйте sandbox для тестовой среды
  constructor() {}

  async getAnalyticsData(dto: AppStoreTokenDto) {
    const token = this.generateToken(dto);
    const url =
      'https://api.appstoreconnect.apple.com/v1/apps?include=appStoreVersions';

    try {
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      this.logger.error(
        'Error fetching App Store Connect analytics:',
        error.response?.data || error.message,
      );
      throw new Error('Failed to fetch App Store Connect analytics');
    }
  }

  async getAnalyticsDataForBundleId(bundleId: string, dto: AppStoreTokenDto) {
    const token = this.generateToken(dto);
    const url = `https://api.appstoreconnect.apple.com/v1/apps?filter[bundleId]=${bundleId}&include=appStoreVersions`;
    // filter[bundleId]=com.chkn.rod&

    try {
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      this.logger.error(
        'Error fetching App Store Connect analytics:',
        error.response?.data || error.message,
      );
      throw new Error('Failed to fetch App Store Connect analytics');
    }
  }

  async sendPushNotification(dto: PushNotificationDto & AppStoreTokenDto) {
    const token = this.generateToken(dto);
    const url = `https://${this.apnsHost}/3/device/${dto.deviceToken}`;

    const notificationData = {
      aps: {
        alert: dto.alert,
        badge: dto.badge,
        sound: dto.sound,
      },
    };

    try {
      const response = await axios.post(url, notificationData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'apns-topic': dto.bundleId,
          'Content-Type': 'application/json',
        },
      });

      return response.data;
    } catch (error) {
      this.logger.error(
        'Error sending APNs push notification:',
        error.response?.data || error.message,
      );
      throw new Error('Failed to send push notification');
    }
  }

  private generateToken({ keyId, issuerId, privateKey }: AppStoreTokenDto) {
    return jwt.sign(
      {
        iss: issuerId,
        exp: Math.floor(Date.now() / 1000) + 1200,
        aud: 'appstoreconnect-v1',
      },
      privateKey,
      {
        algorithm: 'ES256',
        header: {
          alg: 'ES256',
          kid: keyId,
          typ: 'JWT',
        },
      },
    );
  }
}
