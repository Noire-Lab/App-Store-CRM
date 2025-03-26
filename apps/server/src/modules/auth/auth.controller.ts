import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Put,
  Req,
  Res,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response } from 'express';
import { ChangePasswordUserDto, LoginDto, RegisterDto } from './auth.dto';
import { AuthService } from './auth.service';
import { CookieConfig } from '@/common/config/cookie.config';
import { ConfigNames } from '@/common/types/config';
import { GuardedRequest } from '@/common/types';
import { RefreshTokenGuard } from '@/common/guards/refresh.guard';
import { Public } from '@/common/decorators/public.decorator';
import { AppResponse } from '@crm/shared';
import { CurrentUserDto } from '../users/users.dto';

@Controller('auth')
export class AuthController {
  private readonly cookieConfig: CookieConfig;
  constructor(
    private readonly configService: ConfigService,
    private readonly authService: AuthService,
  ) {
    const config = this.configService.getOrThrow<CookieConfig>(
      ConfigNames.COOKIES,
    );
    this.cookieConfig = config;
  }

  // @HttpCode(HttpStatus.OK)
  // @UseInterceptors(ClassSerializerInterceptor)
  @Post('register')
  async register(
    @Body() body: RegisterDto,
    @Res() res: Response,
    @Req() req: Request,
  ) {
    await this.authService.register(body, req);

    res.status(HttpStatus.NO_CONTENT).send();
  }

  @Public()
  @Post('login')
  async login(
    @Body() body: LoginDto,
    @Res() res: Response,
    @Req() req: Request,
  ) {
    const [{ accessToken, refreshToken }] = await this.authService.login(
      body,
      req,
    );

    res.cookie(this.cookieConfig.accessCookieName, accessToken, {
      path: '/',
      httpOnly: true,
      maxAge: this.cookieConfig.accessCookieLife,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
    });

    res.cookie(this.cookieConfig.refreshCookieName, refreshToken, {
      path: '/',
      httpOnly: true,
      maxAge: this.cookieConfig.refreshCookieLife,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
    });

    return res.status(HttpStatus.NO_CONTENT).send();
  }

  @Public()
  @UseGuards(RefreshTokenGuard)
  @Get('refresh')
  async refresh(@Req() req: GuardedRequest, @Res() res: Response) {
    const { accessToken } = await this.authService.refresh(req.user);
    return res.status(HttpStatus.OK).json(new AppResponse(true, accessToken));
  }

  @Public()
  @Delete('logout')
  async logout(@Req() req: Request, @Res() res: Response) {
    const refreshToken: string | undefined =
      req.cookies[this.cookieConfig.refreshCookieName];

    if (refreshToken) {
      await this.authService.logout(refreshToken);
    }

    res.clearCookie(this.cookieConfig.refreshCookieName);
    res.clearCookie(this.cookieConfig.accessCookieName);
    return res.status(HttpStatus.NO_CONTENT).send();
  }

  @Put('/change-password')
  async changePassword(
    @Req() req: GuardedRequest,
    @Body() body: ChangePasswordUserDto,
    @Res() res: Response,
  ) {
    const user = await this.authService.changePassword(req.user.userId, body);
    return res.status(HttpStatus.OK).json(new AppResponse(true, user));
  }
}
