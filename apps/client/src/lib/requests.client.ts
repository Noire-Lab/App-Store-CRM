'use client';

import { z } from 'zod';
import { api } from './api';
import { LoginFormSchema, RegisterFormSchema } from '@crm/shared';
import { apiRoutes } from './routes';

export async function login(dto: z.infer<typeof LoginFormSchema>) {
  const { data } = await api.post(apiRoutes.login, dto);
  return data;
}

export async function register(dto: z.infer<typeof RegisterFormSchema>) {
  const { data } = await api.post(apiRoutes.register, dto);
  return data;
}

export async function pushNotifications(dto: z.infer<typeof RegisterFormSchema>) {
  const { data } = await api.post(apiRoutes.register, dto);
  return data;
}

