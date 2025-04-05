import { AppleAccountService } from './apple.account.service';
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
  Query,
  Req,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import {
  CreateAppleAccountDto,
  FindManyAppleAccountQuery,
  UpdateAppleAccountDto,
} from './apple.dto';
import { GuardedRequest } from '@/common/types';

@Controller('apple-account')
export class AppleAccountController {
  constructor(private readonly appleAccountService: AppleAccountService) {}

  @Get(':id')
  async getOne(@Param('id') id: string, @Res() res: Response) {
    try {
      const appleAccount = await this.appleAccountService.find(id);
      return appleAccount
        ? res.status(HttpStatus.OK).json(new AppResponse(true, appleAccount))
        : res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    } catch (error) {
      return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }

  @Get()
  async get(@Query() query: FindManyAppleAccountQuery, @Res() res: Response) {
    try {
      const appleAccounts = await this.appleAccountService.findMany(query);
      return res
        .status(HttpStatus.OK)
        .json(new AppResponse(true, appleAccounts));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }

  @Post()
  async create(
    @Req() req: GuardedRequest,
    @Res() res: Response,
    @Body() body: CreateAppleAccountDto,
  ) {
    try {
      const data = await this.appleAccountService.upsert(req.user.userId, body);

      return res.status(HttpStatus.CREATED).json(new AppResponse(true, data));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Res() res: Response,
    @Req() req: GuardedRequest,
    @Body() body: UpdateAppleAccountDto,
  ) {
    try {
      const appleAccount = await this.appleAccountService.upsert(req.user.userId, body, id);
      if (appleAccount) {
        return res
          .status(HttpStatus.OK)
          .json(new AppResponse(true, appleAccount));
      } else {
        return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
      }
    } catch (error) {
      return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }

  @Delete(':id')
  async delete(@Param('id') id: string, @Res() res: Response) {
    try {
      await this.appleAccountService.delete(id);
      res.status(HttpStatus.OK).json(new AppResponse(true));
    } catch (error) {
      res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }
}
