import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { JwtConfig } from '@/common/config/jwt.config';
import { ConfigNames } from '@/common/types/config';
import { User, SessionStatus } from 'prisma-package';
import { PrismaService } from '../prisma/prisma.service';
import { TokenPayload } from '@/common/types';

export interface IGeneratedTokens {
  accessToken: string;
  refreshToken: string;
}

@Injectable()
export class SessionsService {
  private readonly _config: JwtConfig;
  constructor(
    private readonly _prisma: PrismaService,
    private readonly _jwtService: JwtService,
    private readonly _configService: ConfigService,
  ) {
    const config = this._configService.getOrThrow<JwtConfig>(ConfigNames.JWT);
    this._config = config;
  }

  generateTokens({ userId, role }: TokenPayload): IGeneratedTokens {
    const tokenPayload: TokenPayload = {
      userId,
      role,
    };
    const accessToken = this._jwtService.sign(tokenPayload, {
      secret: this._config.accessTokenSecret,
      expiresIn: this._config.accessJwtLife,
    });
    const refreshToken = this._jwtService.sign(tokenPayload, {
      secret: this._config.refreshTokenSecret,
      expiresIn: this._config.refreshJwtLife,
    });

    return {
      accessToken,
      refreshToken,
    };
  }

  validateAccessToken(token: string): TokenPayload | null {
    const user = this._validateToken(token, this._config.accessTokenSecret);
    return user;
  }

  async validateRefreshToken(
    refreshToken: string,
  ): Promise<TokenPayload | null> {
    const session = await this._prisma.session.findUnique({
      where: { refreshToken },
    });

    if (!session) {
      return null;
    }

    const tokenPayload = this._validateToken(
      refreshToken,
      this._config.refreshTokenSecret,
    );

    if (!tokenPayload) {
      await this._prisma.session.update({
        where: { userId: session.userId },
        data: {
          refreshToken: null,
          status: SessionStatus.EXPIRED,
        },
      });
    }

    return tokenPayload;
  }

  saveRefreshToken(
    user: User,
    refreshToken: string,
    ip?: string,
    userAgent?: string,
  ) {
    return this._prisma.session.upsert({
      create: {
        refreshToken,
        userId: user.id,
        ip,
        userAgent,
        status: SessionStatus.ACTIVE,
      },
      update: {
        refreshToken,
        userId: user.id,
        ip,
        userAgent,
        status: SessionStatus.ACTIVE,
      },
      where: { userId: user.id, userAgent, ip },
    });
  }

  async removeRefreshToken(refreshToken: string) {
    return this._prisma.session.update({
      where: { refreshToken },
      data: { status: SessionStatus.REVOKED, refreshToken: null },
    });
  }

  private _validateToken(token: string, secret: string): TokenPayload | null {
    try {
      const user = this._jwtService.verify(token, {
        secret,
      });

      return user;
    } catch (e) {
      if (e instanceof Error) {
        console.error('USER TOKEN NOT VALID ERROR', e.message, e.name, e.stack);
      }

      return null;
    }
  }
}
