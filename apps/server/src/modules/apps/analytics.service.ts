import { countries } from '@crm/shared';
import { HttpService } from '@nestjs/axios';
import {
  BadRequestException,
  HttpStatus,
  Injectable,
  Logger,
} from '@nestjs/common';
import { AxiosError } from 'axios';
import * as DeviceDetector from 'device-detector-js';
import { Request, Response } from 'express';
import { Prisma } from 'prisma-package';
import { catchError, firstValueFrom } from 'rxjs';
import { UAParser } from 'ua-parser-js';
import { PrismaService } from '../prisma/prisma.service';
import { AnalyticsQueryDto } from './apps.dto';
import { getIp, isAppleModerator } from '../../common/utils/helpers';

const unkwn = 'Неизвестно';

@Injectable()
export class AnalyticsService {
  private readonly logger = new Logger(AnalyticsService.name);

  constructor(
    private prisma: PrismaService,
    private readonly httpService: HttpService,
  ) {}

  async findAll(query: AnalyticsQueryDto, id?: string) {
    const {
      skip = 0,
      take = 20,
      ip,
      appleModerator,
      bot,
      browser,
      clickId,
      country,
      deviceModel,
      deviceType,
      os,
      provider,
      startDate,
      endDate,
      timeRange,
    } = query;

    const where: Prisma.ClickAnalyticWhereInput = {};

    // Basic filters
    if (id) where.appId = id;
    if (ip) where.ip = { contains: ip, mode: 'insensitive' };
    if (provider) where.provider = { contains: provider, mode: 'insensitive' };
    if (appleModerator !== undefined) where.appleModerator = appleModerator;
    if (bot !== undefined) where.bot = bot;
    if (browser) where.browser = { contains: browser, mode: 'insensitive' };
    if (country) where.iso2 = { contains: country, mode: 'insensitive' };
    if (deviceModel)
      where.deviceModel = { contains: deviceModel, mode: 'insensitive' };
    if (deviceType)
      where.deviceType = { contains: deviceType, mode: 'insensitive' };
    if (os) where.os = { contains: os, mode: 'insensitive' };
    if (clickId) where.clickId = { equals: +clickId };

    // Date filters
    if (startDate || endDate || timeRange) {
      where.createdAt = {};

      if (startDate) where.createdAt.gte = new Date(startDate);
      if (endDate) where.createdAt.lte = new Date(endDate);

      if (timeRange && !startDate && !endDate) {
        const now = new Date();
        switch (timeRange) {
          case 'today':
            where.createdAt.gte = new Date(now.setHours(0, 0, 0, 0));
            break;
          case 'yesterday':
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            where.createdAt.gte = new Date(yesterday.setHours(0, 0, 0, 0));
            where.createdAt.lte = new Date(yesterday.setHours(23, 59, 59, 999));
            break;
          case 'last7days':
            const last7days = new Date();
            last7days.setDate(last7days.getDate() - 7);
            where.createdAt.gte = last7days;
            break;
          case 'last30days':
            const last30days = new Date();
            last30days.setDate(last30days.getDate() - 30);
            where.createdAt.gte = last30days;
            break;
          case 'thisMonth':
            const thisMonthStart = new Date();
            thisMonthStart.setDate(1);
            thisMonthStart.setHours(0, 0, 0, 0);
            where.createdAt.gte = thisMonthStart;
            break;
          case 'lastMonth':
            const lastMonthStart = new Date();
            lastMonthStart.setMonth(lastMonthStart.getMonth() - 1);
            lastMonthStart.setDate(1);
            lastMonthStart.setHours(0, 0, 0, 0);

            const lastMonthEnd = new Date();
            lastMonthEnd.setMonth(lastMonthEnd.getMonth() - 1);
            lastMonthEnd.setDate(
              new Date(
                lastMonthEnd.getFullYear(),
                lastMonthEnd.getMonth() + 1,
                0,
              ).getDate(),
            );
            lastMonthEnd.setHours(23, 59, 59, 999);

            where.createdAt.gte = lastMonthStart;
            where.createdAt.lte = lastMonthEnd;
            break;
        }
      }
    }

    return this.prisma.clickAnalytic.findMany({
      skip,
      take,
      where,
      orderBy: {
        createdAt: 'desc',
      },
      include: {
        app: true,
      },
    });
  }

  async find(id: string) {
    return this.prisma.app.findUnique({
      where: { id },
      include: {
        user: true,
        geo: true,
        geoBlocked: true,
        domain: true,
      },
    });
  }

  async click(
    req: Request,
    res: Response,
    app_key?: string,
    click_from?: string,
  ) {
    const app = await this.prisma.app.findUnique({
      where: { apiKey: app_key },
      include: {
        user: true,
        geo: true,
        geoBlocked: true,
        domain: true,
      },
    });

    if (!app) {
      throw new BadRequestException('No app with such key.');
    }

    if (!app.mainLink) {
      throw new BadRequestException('No app main link.');
    }

    const ip = getIp(req);
    const userAgent = req.headers['user-agent'];
    const geo: any = await this.checkHost(ip!);
    const parser = new UAParser(userAgent);
    const browser = parser.getBrowser();
    const os = parser.getOS();
    const parserDevice = parser.getDevice();
    const appleModerator = isAppleModerator(ip!);
    const detector = new DeviceDetector();
    const { bot, device } = detector.parse(userAgent!);
    const country = countries.find(
      (value) => value.iso3.toLowerCase() === geo.country_code3.toLowerCase(),
    );
    const vpn = geo?.security?.is_proxy;

    let message: string = ''; // Инициализация пустой строкой
    if (appleModerator) {
      message = 'Модератор Apple';
    } else if (bot?.name) {
      message += ', Бот';
    } else if (vpn) {
      message += ', VPN';
    }

    if (message.startsWith(', ')) {
      message = message.slice(2);
    }

    if (!message) {
      message = 'Нет сообщения';
    }

    const { count } = await this.upsertCounter('CLICK', 'increment', 1);
    const newClick = await this.prisma.clickAnalytic.create({
      data: {
        browserVersion: browser.version ?? unkwn,
        language: geo.languages ?? unkwn,
        region: geo.state_prov ?? unkwn,
        osVersion: os.version ?? unkwn,
        vpn: geo?.security?.is_proxy ?? false,
        clickFrom: click_from ?? unkwn,
        clickId: count,
        appleModerator: appleModerator ?? false,
        bot: bot?.name ? true : false,
        message: message?.trim(),
        browser: browser.name ?? unkwn,
        userAgent: userAgent ?? unkwn,
        deviceModel: parserDevice.model ?? unkwn,
        deviceType: device?.type ?? unkwn,
        os: os.name ?? unkwn,
        ip: ip ?? unkwn,
        country: country?.name ?? unkwn,
        flag: country?.flag ?? unkwn,
        iso2: country?.iso2 ?? unkwn,
        iso3: country?.iso3 ?? unkwn,
        city: geo?.city ?? unkwn,
        provider: geo?.isp ?? unkwn,
        appId: app.id,
      },
    });

    if (!newClick) {
      await this.upsertCounter('CLICK', 'decrement', 1);
      throw new BadRequestException('Something wrong.');
    }

    res.status(HttpStatus.PERMANENT_REDIRECT).redirect(app.mainLink);
  }

  private async checkHost(ip: string) {
    // const url = `https://api.ipgeolocation.io/ipgeo?apiKey=63d465d8151e4b34bdd54b3dd866d3b4&ip=${ip}&fields=geo&include=security`;
    const url = `https://api.ipgeolocation.io/ipgeo?apiKey=63d465d8151e4b34bdd54b3dd866d3b4&ip=${ip}`;
    const { data } = await firstValueFrom(
      this.httpService.get(url).pipe(
        catchError((error: AxiosError) => {
          this.logger.error(
            `ipgeolocation Error: ${error.message} - Response: ${error.response?.data}`,
            error.stack,
          );

          throw new BadRequestException(
            `ipgeolocation Error ${error.code}: ${error.message} ${error.stack}`,
          );
        }),
      ),
    );
    return data;
  }

  private async upsertCounter(
    name: 'CLICK',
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
