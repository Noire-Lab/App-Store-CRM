import { NestApplication, NestFactory } from '@nestjs/core';
import { AppModule } from './modules/app/app.module';
import { ConfigService } from '@nestjs/config';
import { AppConfig } from './common/config/app.config';
import { ConfigNames } from './common/types/config';
import * as cookieParser from 'cookie-parser';
import * as csurf from 'csurf';
import { Logger } from '@nestjs/common';
import { ExceptionsFilter } from './common/Exceptions.filter';
import { LoggingInterceptor } from './common/Logging.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const config = configService.get<AppConfig>(ConfigNames.APP);

  if (!config) {
    throw new Error('App config does not exists');
  }

  app.setGlobalPrefix('api');
  app.use(cookieParser());
  // app.use(csurf({ cookie: true }));
  app.enableCors({
    credentials: true,
    origin: [
      'q2db1v0j-3000.euw.devtunnels.ms',
      'localhost:3000',
      '127.0.0.1:3000',
      'localhost:5001',
      '127.0.0.1:5001',
      'https://q2db1v0j-3000.euw.devtunnels.ms',
      'http://localhost:3000',
      'http://127.0.0.1:3000',
      'http://localhost:5001',
      'http://127.0.0.1:5001',
      '*',
    ],
  });
  app.useGlobalInterceptors(new LoggingInterceptor());
  app.useGlobalFilters(new ExceptionsFilter());

  await app.listen(config.port, () =>
    new Logger(NestApplication.name).log(
      `Server started on port: \x1b[33m${config.port}\x1b[0m`,
    ),
  );
}
bootstrap();
