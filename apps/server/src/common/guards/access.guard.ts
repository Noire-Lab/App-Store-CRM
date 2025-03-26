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
import { accessCookieName, accessStrategyName } from '@crm/shared';
import { IS_PUBLIC_KEY } from '@/common/decorators/public.decorator';
import { Reflector } from '@nestjs/core';

@Injectable()
export class AccessTokenGuard
  extends AuthGuard(accessStrategyName)
  implements CanActivate
{
  constructor(
    @Inject(SessionsService) private readonly _sessionService: SessionsService,
    private reflector: Reflector,
  ) {
    super();
  }
  canActivate(context: ExecutionContext) {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest<GuardedRequest>();
    const accessToken = request.cookies[accessCookieName];
    if (!accessToken) {
      throw new UnauthorizedException();
    }

    const payload = this._sessionService.validateAccessToken(accessToken);
    if (!payload) {
      throw new UnauthorizedException();
    }

    request.user = payload;
    return true;
  }
}
