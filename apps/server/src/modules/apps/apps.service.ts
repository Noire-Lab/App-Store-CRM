import { BadRequestException, HttpStatus, Injectable } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppDto, UpdateAppDto } from './apps.dto';
import { AppService } from '../app/app.service';
import { ApiAnswerType, ApiAnswerTypeAction, Prisma } from 'prisma-package';
import * as fs from 'fs';
import * as path from 'path';
import { join } from 'node:path';
import { Request, Response } from 'express';
import * as geoip from 'geoip-lite';
import { UAParser } from 'ua-parser-js';
import { getIp, isAppleModerator } from './helpers';
import { AppResponse } from '@crm/shared';

export const LANDINGS_DIR = '/assets/landings';
export const LANDINGS_PATH = join(process.cwd(), LANDINGS_DIR);

@Injectable()
export class AppsService {
  constructor(
    private prisma: PrismaService,
    private appService: AppService,
  ) {}

  async update(id: string, dto: UpdateAppDto) {
    const { geo, geoBlocked, domain, apiLink, ...data } = dto;

    if (data.apiAnswerTypeLanding) {
      await this.createHtmlFile(id, data.apiAnswerTypeLanding);
    }

    await this.prisma.countryBlocked.deleteMany({
      where: {
        appId: id,
      },
    });

    await this.prisma.country.deleteMany({
      where: {
        appId: id,
      },
    });

    if (geo.length !== 0) {
      await this.prisma.country.createMany({
        data: geo.map((c) => ({ ...c, appId: id })),
      });
    }

    if (geoBlocked.length !== 0) {
      await this.prisma.countryBlocked.createMany({
        data: geoBlocked.map((c) => ({ ...c, appId: id })),
      });
    }

    const url = new URL(apiLink);
    const newApiLink = `${domain}${url.pathname}${url.search}${url.hash}`;

    const app = await this.prisma.app.update({
      where: { id },
      data: {
        ...data,
        apiLink: newApiLink,
        domain: {
          connect: { url: domain },
        },
      },
      include: { domain: true, geo: true, geoBlocked: true },
    });

    return app;
  }

  async findAll(filters: any) {
    const {
      name,
      domain,
      apiKey,
      username,
      startDate,
      endDate,
      sortBy,
      sortOrder,
    } = filters;

    const where: Prisma.AppWhereInput = {};
    if (name) where.name = { contains: name, mode: 'insensitive' };
    if (domain) where.domain = { url: domain };
    if (apiKey) where.apiKey = { contains: apiKey, mode: 'insensitive' };
    if (username)
      where.user = {
        name: { contains: username, mode: 'insensitive' },
      };
    if (startDate && endDate)
      where.createdAt = {
        gte: new Date(startDate),
        lte: new Date(endDate),
      };

    const orderBy: Prisma.AppOrderByWithRelationInput = {};
    if (sortBy) {
      orderBy[sortBy] = sortOrder === 'desc' ? 'desc' : 'asc';
    }

    return this.prisma.app.findMany({
      where,
      orderBy,
      include: {
        user: true,
        geo: true,
      },
    });
  }

  async findOne(id: string) {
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

  async create(userId: string, data: CreateAppDto) {
    const url = new URL(data.apiLink).origin;
    const domain = await this.prisma.domain.upsert({
      where: {
        url,
      },
      create: { url },
      update: { url },
    });

    if (!domain) {
      throw new BadRequestException('Failed to create or update domain');
    }

    const app = await this.prisma.app.create({
      data: {
        name: data.name,
        notes: data.notes,
        apiKey: data.apiKey,
        apiLink: data.apiLink,
        apiClickLink: data.apiClickLink,
        domainId: domain.id,
        userId,
      },
      include: { domain: true, geo: true, geoBlocked: true },
    });

    if (!app) {
      throw new BadRequestException('Failed to create app');
    }

    await this.appService.upsertCounter('APPS');

    return app;
  }

  async delete(id: string) {
    const app = await this.prisma.app.findUnique({
      where: { id },
      select: { status: true },
    });

    if (!app) {
      return null;
    }

    await this.appService.upsertCounter('APPS', 'decrement');
    await this.appService.upsertCounter(app.status, 'decrement');
    return this.prisma.app.delete({
      where: { id },
    });
  }

  generateApiKey() {
    return uuidv4().replace(/-/g, '');
  }

  private async createHtmlFile(id: string, str: string) {
    try {
      const landingDir = path.join(LANDINGS_PATH, id);

      if (!fs.existsSync(landingDir)) {
        fs.mkdirSync(landingDir, { recursive: true });
      }

      const filePath = path.join(landingDir, 'index.html');
      await fs.promises.writeFile(filePath, str, 'utf-8');

      console.log(`HTML file created at: ${filePath}`);
    } catch (error) {
      throw new BadRequestException('Failed to save HTML file');
    }
  }

  async getData(req: Request, res: Response, app_key: string) {
    const ip = getIp(req);
    const userAgent = req.headers['user-agent'];
    const geo = geoip.lookup(ip!);
    const appleModerator = isAppleModerator(ip!);
    let isAllowed = true;

    if (appleModerator) {
      isAllowed = false;
    }

    console.log(geo?.country);
    // const parser = new UAParser(userAgent);
    // const browser = parser.getBrowser();
    // const os = parser.getOS();
    // const device = parser.getDevice();

    const app = await this.prisma.app.findUnique({
      where: { apiKey: app_key },
      include: {
        geo: true,
        geoBlocked: true,
        domain: true,
      },
    });

    if (!app) {
      throw new BadRequestException('No app with such key.');
    }

    const typeAction: ApiAnswerTypeAction = app?.apiAnswerTypeAction;
    const apiResponseType: ApiAnswerType = app?.apiAnswerType;

    if (
      app?.isAllGeoAllowed &&
      app?.geoBlocked.some(({ iso2, iso3, name }) =>
        [iso2, iso3, name].some(
          (code) =>
            geo?.country.toLowerCase().trim() === code.toLowerCase().trim(),
        ),
      )
    ) {
      isAllowed = false;
    }

    if (
      !app?.isAllGeoAllowed &&
      !app?.geo.some(({ iso2, iso3, name }) =>
        [iso2, iso3, name].some(
          (code) =>
            geo?.country.toLowerCase().trim() === code.toLowerCase().trim(),
        ),
      )
    ) {
      isAllowed = false;
    }

    if (!isAllowed) {
      if (apiResponseType === 'json') {
        res.status(HttpStatus.OK).json(app.apiAnswerTypeJsonModerator);
      }

      if (app?.apiAnswerType === 'action') {
        if (typeAction === 'TEXT') {
          res
            .status(HttpStatus.OK)
            .json(app.apiAnswerTypeActionText ?? 'Ошибка');
        }

        if (typeAction === 'REDIRECT') {
          res
            .status(HttpStatus.PERMANENT_REDIRECT)
            .redirect(app.apiAnswerTypeActionRedirect ?? 'https://google.com');
        }

        if (typeAction === 'NOTHING') {
          res.status(HttpStatus.OK).send();
        }

        if (typeAction === 'ERROR404') {
          res.status(HttpStatus.NOT_FOUND).send();
        }
      }
    }

    if (isAllowed) {
      if (app?.apiAnswerType === 'json') {
        res.status(HttpStatus.OK).send(app.apiAnswerTypeJsonUser);
      }

      if (app?.apiAnswerType === 'landing') {
        res
          .status(HttpStatus.OK)
          .redirect(`${process.env.BACKEND_URL}/api/landings/${app.id}`);
      }
    }

    res.status(HttpStatus.NOT_FOUND).send();
  }
}
