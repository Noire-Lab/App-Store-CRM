import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Request } from 'express';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const response = context.switchToHttp().getResponse();
    const { method, url } = request;
    const start = process.hrtime.bigint();

    return next.handle().pipe(
      tap(() => {
        const statusCode = response.statusCode;
        const end = process.hrtime.bigint();
        const durationMs = Number(end - start) / 1_000_000;
        const logMessage = `Request: ${method} ${url} - Status: ${statusCode} - Duration: ${durationMs.toFixed(3)} ms`;

        // Color the log red for status codes 4xx or 5xx
        if (400 <= statusCode) {
          this.logger.error(logMessage);
        } else {
          this.logger.log(logMessage);
        }
      }),
    );
  }
}
