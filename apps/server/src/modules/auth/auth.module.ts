import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { SessionsModule } from '../sessions/sessions.module';
import { AuthSeed } from '../application_seed/services/auth.seed';
import { APP_GUARD } from '@nestjs/core';
import { AccessTokenGuard } from '@/common/guards/access.guard';

@Module({
  imports: [SessionsModule],
  controllers: [AuthController],
  providers: [
    AuthService,
    AuthSeed,
    {
      provide: APP_GUARD,
      useClass: AccessTokenGuard,
    },
  ],
  exports: [AuthService, AuthSeed],
})
export class AuthModule {}
