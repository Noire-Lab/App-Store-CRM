import { registerAs } from '@nestjs/config';
import { accessJwtLife, refreshJwtLife } from '@crm/shared';
import { ConfigNames } from '@/common/types/config';

export interface JwtConfig {
  accessTokenSecret: string;
  refreshTokenSecret: string;
  accessJwtLife: string;
  refreshJwtLife: string;
}

export default registerAs(ConfigNames.JWT, () => {
  const accessTokenSecret = process.env.JWT_ACCESS_SECRET;
  const refreshTokenSecret = process.env.JWT_REFRESH_SECRET;

  if (!accessTokenSecret || !refreshTokenSecret) {
    throw new Error('[Jwt config]: JWT secrets not defined');
  }

  const config: JwtConfig = {
    accessTokenSecret,
    refreshTokenSecret,
    accessJwtLife,
    refreshJwtLife,
  };

  return config;
});
