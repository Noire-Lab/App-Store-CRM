import {
  accessCookieLife,
  accessCookieName,
  refreshCookieLife,
  refreshCookieName
} from '@crm/shared';
import { registerAs } from '@nestjs/config';
import { ConfigNames } from '../types/config';

export interface CookieConfig {
  accessCookieName: string;
  refreshCookieName: string;
  accessCookieLife: number;
  refreshCookieLife: number;
}

export default registerAs(ConfigNames.COOKIES, () => {
  accessCookieLife;
  const config: CookieConfig = {
    accessCookieName,
    refreshCookieName,
    accessCookieLife,
    refreshCookieLife
  } as const;

  return config;
});
