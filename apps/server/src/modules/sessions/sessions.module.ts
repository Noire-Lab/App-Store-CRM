import { Global, Module } from '@nestjs/common';
import { SessionsService } from './sessions.service';
import { JwtModule, JwtService } from '@nestjs/jwt';

@Global()
@Module({
  imports: [JwtModule.register({})],
  controllers: [],
  providers: [SessionsService, JwtService],
  exports: [SessionsService, JwtService],
})
export class SessionsModule {}
