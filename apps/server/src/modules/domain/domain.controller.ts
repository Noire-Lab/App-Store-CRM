import { GuardedRequest } from '@/common/types';
import { AppResponse } from '@crm/shared';
import { Body, Controller, Get, HttpStatus, Post, Req, Res } from '@nestjs/common';
import { Response } from 'express';
import { CreateDomainDto } from './domain.dto';
import { DomainService } from './domain.service';

@Controller('domain')
export class DomainController {
  constructor(private readonly domainService: DomainService) {}

  @Get()
  async get(@Res() res: Response) {
    try {
      const domains = await this.domainService.findAll();
      return res.status(HttpStatus.OK).json(new AppResponse(true, domains));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }

  @Post()
  async create(
    @Res() res: Response,
    @Body() body: CreateDomainDto,
  ) {
    try {
      const domain = await this.domainService.create(body);

      return res.status(HttpStatus.CREATED).json(new AppResponse(true, domain));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }
}
