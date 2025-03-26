import { Request } from 'express';

export const getIp = (req: Request) => {
  if (typeof req.headers['x-forwarded-for'] === 'string') {
    return req.headers['x-forwarded-for'].split(',')[0];
  } else if (Array.isArray(req.headers['x-forwarded-for'])) {
    return req.headers['x-forwarded-for'][0];
  } else {
    return req.socket.remoteAddress === '::1'
      ? '16.8.8.8'
      : req.socket.remoteAddress;
  }
};

export const isAppleModerator = (ip: string) =>
  !!ip && (ip.startsWith('17.') || ip.startsWith('139.'));
