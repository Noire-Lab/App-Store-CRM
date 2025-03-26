export interface NestHttpException {
  statusCode: number;
  message: string;
  path: string;
  timestamp: string;
}
