import { GuardedRequest } from '@/common/types';
import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Put,
  Req,
  Res,
  UseInterceptors
} from '@nestjs/common';
import { Response } from 'express';
import { ChangeNameUserDto, CurrentUserDto } from './users.dto';
import { UserService } from './users.service';
import { AppResponse } from '@crm/shared';

@Controller('users')
export class UserController {
  constructor(private readonly _userService: UserService) {}

  // @Get()
  // async get(@Res() res: Response) {
  //   const users = await this._userService.get();
  //   res.status(HttpStatus.OK).json(new AppResponse(true, users));
  // }

  // @Get(':id')
  // async getOne(@Param('id') id: string, @Res() res: Response) {
  //   const user = await this._userService.getOne(id);
  //   res.status(HttpStatus.OK).json(new AppResponse(true, user));
  // }

  // @Post()
  // async create(@Body() body: CreateUserDto, @Res() res: Response) {
  //   const user = await this._userService.create(body);
  //   res.status(HttpStatus.CREATED).json(new AppResponse(true, user));
  // }

  // @Put(':id')
  // async update(
  //   @Param('id') id: string,
  //   @Body() body: UpdateUserDto,
  //   @Res() res: Response,
  // ) {
  //   const user = await this._userService.update(id, body);
  //   res.status(HttpStatus.OK).json(new AppResponse(true, user));
  // }

  // @Delete(':id')
  // async remove(@Param('id') id: string, @Res() res: Response) {
  //   await this._userService.remove(id);
  //   res.status(HttpStatus.NO_CONTENT).send();
  // }

  @Put('/change-name')
  async changeName(
    @Req() req: GuardedRequest,
    @Body() body: ChangeNameUserDto,
    @Res() res: Response,
  ) {
    const user = await this._userService.update(req.user.userId, body);
    return res.status(HttpStatus.OK).json(new AppResponse(true, user));
  }

  @HttpCode(HttpStatus.OK)
  @UseInterceptors(ClassSerializerInterceptor)
  @Get('/current')
  async getCurrent(@Req() req: GuardedRequest) {
    const user = await this._userService.getOne(req.user.userId);
    return new CurrentUserDto(user);
  }
}
