import { ExceptionFilter, Catch, ArgumentsHost, Logger } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class ExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(ExceptionsFilter.name);

  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.status || 500;

    this.logger.error(
      `Request failed: ${request.method} ${request.url} - Status Code: ${status}`,
      // exception.stack,
    );

    const errorResponse: Record<string, unknown> = {
      statusCode: status,
      message: exception.message || 'Internal server error',
      timestamp: new Date().toISOString(),
      path: request.url
    };

    // Show path only in development mode
    if (process.env.NODE_ENV === 'production') {
      delete errorResponse.path
    }

    response.status(status).json(errorResponse);
  }
}