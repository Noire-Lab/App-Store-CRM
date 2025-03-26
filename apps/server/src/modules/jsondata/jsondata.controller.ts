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
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { CreateJSONDataDto, UpdateJSONDataDto } from './jsondata.dto';
import { JSONDataService } from './jsondata.service';

@Controller('jsondata')
export class JSONDataController {
  constructor(private readonly jsondataService: JSONDataService) {}

  @Get(':id')
  async getOne(@Param('id') id: string, @Res() res: Response) {
    try {
      const jsondata = await this.jsondataService.findOne(id);
      return jsondata
        ? res.status(HttpStatus.OK).json(new AppResponse(true, jsondata))
        : res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    } catch (error) {
      return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }

  @Get()
  async get(@Res() res: Response) {
    try {
      const jsondatas = await this.jsondataService.findAll();
      return res.status(HttpStatus.OK).json(new AppResponse(true, jsondatas));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }

  @Get(':id')
  async getOneJson(@Param('id') id: string, @Res() res: Response) {
    try {
      const jsondata = await this.jsondataService.findOne(id);
      if (!jsondata) {
        return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
      }

      try {
        const parsedContent = JSON.parse(jsondata.content);
        return res.status(HttpStatus.OK).json(parsedContent);
      } catch (jsonError) {
        return res
          .status(HttpStatus.BAD_REQUEST)
          .json(new AppResponse(false, undefined, 'Invalid JSON format'));
      }
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }

  @Post()
  async create(@Res() res: Response, @Body() body: CreateJSONDataDto) {
    try {
      const jsondata = await this.jsondataService.create(body);

      return res
        .status(HttpStatus.CREATED)
        .json(new AppResponse(true, jsondata));
    } catch (error) {
      return res
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .json(new AppResponse(false, undefined, error?.message));
    }
  }

  @Put(':id')
  async update(
    @Res() res: Response,
    @Body() dto: UpdateJSONDataDto,
    @Param('id') id: string,
  ) {
    try {
      const jsondata = await this.jsondataService.update(id, dto);

      if (jsondata!) {
        return res.status(HttpStatus.OK).json(new AppResponse(true, jsondata));
      } else {
        return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
      }
    } catch (error) {
      return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }

  @Delete(':id')
  async delete(@Res() res: Response, @Param('id') id: string) {
    const jsondata = await this.jsondataService.delete(id);
    if (jsondata) {
      return res.status(HttpStatus.OK).json(new AppResponse(true, jsondata));
    } else {
      return res.status(HttpStatus.NOT_FOUND).json(new AppResponse(false));
    }
  }
}
