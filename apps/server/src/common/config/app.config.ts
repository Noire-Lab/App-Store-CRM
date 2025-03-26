import { registerAs } from '@nestjs/config';
import { ConfigNames } from '../types/config';

export interface AppConfig {
  port: number;
  bcryptSalt: number;
  isDev: boolean;
  isProd: boolean;
  telegraphURL: string;
  telegraphAccessToken: string;
  domain: string;
  telegramBotToken: string;
}

export default registerAs(ConfigNames.APP, () => {
  const port = process.env.PORT ? +process.env.PORT : 5001;
  const isProd = process.env.NODE_ENV === 'production';
  const telegraphURL = 'https://api.telegra.ph/createPage';
  const telegraphAccessToken = process.env.TELEGRAPH_ACCESS_TOKEN;
  const domain = process.env.DOMAIN ?? `http://localhost:${port}`;
  const telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;

  if (!telegraphAccessToken || !telegramBotToken) {
    throw new Error('[App config]: telegraphAccessToken not defined');
  }

  const config: AppConfig = {
    port,
    bcryptSalt: 4,
    isDev: !isProd,
    isProd: isProd,
    telegraphURL,
    telegraphAccessToken,
    domain,
    telegramBotToken,
  };

  return config;
});
