import { Public } from '@/common/decorators/public.decorator';
import { AccessLevel } from '@/common/guards/roles.guard';
import { GuardedRequest } from '@/common/types';
import { AppResponse } from '@crm/shared';
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Post,
  Put,
  Req,
  Res
} from '@nestjs/common';
import { Response } from 'express';
import { RoleAccess } from 'prisma-package';
import { CreateAppDto, UpdateAppDto } from './apps.dto';
import { AppsService } from './apps.service';

@Controller('apps')
export class AppsController {
  constructor(private readonly appsService: AppsService) {}

  @Public()
  @AccessLevel(RoleAccess.USER)
  @Get('generate-api-key')
  async generateApiKey(@Res() res: Response) {
    const key = this.appsService.generateApiKey();
    return res.status(HttpStatus.CREATED).json(new AppResponse(true, key));
  }

  @Get(':id')
  async getOne(
    @Param('id') id: string,
    @Req() req: GuardedRequest,
    @Res() res: Response,
  ) {
    try {
      const app = await this.appsService.findOne(id);
      return app
        ? res.status(HttpStatus.OK).json(new AppResponse(true, app))
        : res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    } catch (error) {
      return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }

  @Post()
  async create(
    @Req() req: GuardedRequest,
    @Res() res: Response,
    @Body() body: CreateAppDto,
  ) {
    try {
      const app = await this.appsService.create(req.user.userId, body);

      return res.status(HttpStatus.CREATED).json(new AppResponse(true, app));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }

  @Get()
  async get(@Req() req: GuardedRequest, @Res() res: Response) {
    try {
      const apps = await this.appsService.findAll(req.query);
      return res.status(HttpStatus.OK).json(new AppResponse(true, apps));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }

  @Put(':id')
  async update(
    @Res() res: Response,
    @Body() body: UpdateAppDto,
    @Param('id') id: string,
  ) {
    try {
      console.log(body, 'coming');
      const app = await this.appsService.update(id, body);
      console.log(app, 'result');

      if (app!) {
        return res.status(HttpStatus.OK).json(new AppResponse(true, app));
      } else {
        return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
      }
    } catch (error) {
      return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }

  @Delete(':id')
  async delete(@Res() res: Response, @Param('id') id: string) {
    const app = await this.appsService.delete(id);
    if (app) {
      res.status(HttpStatus.OK).json(new AppResponse(true, app));
    } else {
      res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }
}
