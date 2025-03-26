import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SessionsService } from '@/modules/sessions/sessions.service';
import { GuardedRequest } from '../types';
import { refreshCookieName, refreshStrategyName } from '@crm/shared';

@Injectable()
export class RefreshTokenGuard
  extends AuthGuard(refreshStrategyName)
  implements CanActivate
{
  constructor(
    @Inject(SessionsService) private readonly _sessionService: SessionsService,
  ) {
    super();
  }

  async canActivate(context: ExecutionContext) {
    const request = context.switchToHttp().getRequest<GuardedRequest>();
    const refreshToken = request.cookies[refreshCookieName];
    if (!refreshToken) {
      throw new UnauthorizedException();
    }

    const payload =
      await this._sessionService.validateRefreshToken(refreshToken);
    if (!payload) {
      throw new UnauthorizedException();
    }

    request.user = payload;
    return true;
  }
}
