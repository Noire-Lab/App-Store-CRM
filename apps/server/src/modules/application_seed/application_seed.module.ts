import { Module, OnApplicationBootstrap } from '@nestjs/common';
import { ApplicationSeedService } from './application_seed.service';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [AuthModule],
  providers: [ApplicationSeedService],
})
export class ApplicationSeedModule implements OnApplicationBootstrap {
  constructor(private readonly _seedService: ApplicationSeedService) {}

  async onApplicationBootstrap() {
    await this._seedService.plant();
  }
}
