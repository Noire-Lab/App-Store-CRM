import { AppConfig } from '@/common/config/app.config';
import {
  compareStringWithHash,
  generateHashFromString,
} from '@/common/utils/hash';
import { BadRequestException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import { ConfigNames } from 'src/common/types/config';
import { PrismaService } from '../prisma/prisma.service';
import { SessionsService } from '../sessions/sessions.service';
import { ChangePasswordUserDto, LoginDto } from './auth.dto';
import { TokenPayload } from '@/common/types';

@Injectable()
export class AuthService {
  private readonly _appConfig: AppConfig;
  constructor(
    private readonly _prisma: PrismaService,
    private readonly _configService: ConfigService,
    private readonly _sessionService: SessionsService,
  ) {
    const config = this._configService.getOrThrow<AppConfig>(ConfigNames.APP);
    this._appConfig = config;
  }

  async login({ email, password }: LoginDto, req: Request) {
    const ip = Array.isArray(req.headers['x-forwarded-for'])
      ? req.headers['x-forwarded-for'][0]
      : req.socket.remoteAddress;
    const userAgent = req.headers['user-agent'];

    const user = await this._prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new BadRequestException('Invalid email');
    }

    const isValid = await compareStringWithHash(password, user.password);
    if (!isValid) {
      throw new BadRequestException('Invalid password');
    }

    const tokens = this._sessionService.generateTokens({
      userId: user.id,
      role: user.role,
    });

    await this._sessionService.saveRefreshToken(
      user,
      tokens.refreshToken,
      ip,
      userAgent,
    );

    return [tokens, user] as const;
  }

  async refresh(tokenPayload: TokenPayload) {
    return this._sessionService.generateTokens(tokenPayload);
  }

  async logout(refreshToken: string) {
    await this._sessionService.removeRefreshToken(refreshToken);
  }

  async changePassword(userId: string, dto: ChangePasswordUserDto) {
    const user = await this._prisma.user.findUnique({ where: { id: userId } });
    const { oldPassword, newPassword, confirmPassword } = dto;

    if (!user) throw new BadRequestException('User does not exist');
    if (newPassword !== confirmPassword)
      throw new BadRequestException('Invalid confirm password');
    if (oldPassword === confirmPassword)
      throw new BadRequestException('Old password matches new password');
    if (!(await compareStringWithHash(oldPassword, user.password))) {
      throw new BadRequestException('Invalid old password');
    }

    const hashedPassword = await generateHashFromString(
      confirmPassword,
      this._appConfig.bcryptSalt,
    );
    return this._prisma.user.update({
      where: { id: userId },
      data: { password: hashedPassword },
    });
  }

  async register({ email, password }: LoginDto, req: Request) {
    const isExistUser = await this._prisma.user.findUnique({
      where: { email },
    });

    if (isExistUser) {
      throw new BadRequestException('Email already in use.');
    }

    const hashedPassword = await generateHashFromString(
      password,
      this._appConfig.bcryptSalt,
    );

    const createdUser = await this._prisma.user.create({
      data: { email, password: hashedPassword },
    });

    return createdUser;
  }
}
