'use server';
import {
  AddAccountFormSchema,
  AnalyticsClicksSearchFormSchema,
  AppResponse,
  AppsSearchFormSchema,
  ChangePasswordFormSchema,
  CounterNames,
  CreateAppFormSchema,
  CreateDomainFormSchema,
  CreateJsonDataFormSchema,
  LoginFormSchema,
  UpdateAppFormSchema,
} from '@crm/shared';
import { cookies } from 'next/headers';
import {
  App,
  AppStatus,
  ClickAnalytic,
  Counter,
  Domain,
  JSONData,
  Prisma,
  User,
} from 'prisma-package';
import { z } from 'zod';
import { api } from './api';
import { apiRoutes } from './routes';

export async function getUser() {
  const data = await api.get<Omit<User, 'password'>>(apiRoutes.currentUser, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
  });
  return data.data;
}

export async function changeNameUser(name: string) {
  const data = await api.put(
    apiRoutes.changeName,
    {
      name,
    },
    {
      headers: {
        Cookie: (await cookies()).toString(),
      },
    },
  );
  return data.data;
}

export async function changePassword(
  dto: z.infer<typeof ChangePasswordFormSchema>,
) {
  const data = await api.put(apiRoutes.changePassword, dto, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
  });
  return data.data;
}

export async function getApps(dto: z.infer<typeof AppsSearchFormSchema>) {
  const data = await api.get<
    AppResponse<
      Prisma.AppGetPayload<{
        include: { domain: true; geo: true; geoBlocked: true; user: true };
      }>[]
    >
  >(apiRoutes.apps, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
    params: dto,
  });
  return data.data;
}

export async function getApp(id: string) {
  const data = await api.get<
    AppResponse<
      Prisma.AppGetPayload<{
        include: { domain: true; geo: true; geoBlocked: true };
      }>
    >
  >(apiRoutes.apps + `/${id}`, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
  });
  return data.data;
}

export async function updateApp({
  dto,
  id,
}: {
  dto: z.infer<typeof UpdateAppFormSchema>;
  id: string;
}) {
  const { data } = await api.put<
    AppResponse<
      Prisma.AppGetPayload<{
        include: { domain: true; geo: true; geoBlocked: true };
      }>
    >
  >(apiRoutes.apps + `/${id}`, dto, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
  });
  return data;
}

export async function deleteApp(id: string) {
  const data = await api.delete<AppResponse<App>>(apiRoutes.apps + `/${id}`, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
  });
  return data.data;
}

export async function addAccount(dto: z.infer<typeof AddAccountFormSchema>) {
  const data = await api.post(apiRoutes.accounts, dto, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
  });
  return data.data;
}

export async function generateApiKey() {
  const data = await api.get<AppResponse<string>>(apiRoutes.generateApiKey, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
  });
  return data.data;
}

export async function createApp(dto: z.infer<typeof CreateAppFormSchema>) {
  const parsedCookies = await cookies();
  const { data } = await api.post<AppResponse<App>>(apiRoutes.apps, dto, {
    headers: {
      Cookie: parsedCookies.toString(),
    },
  });
  return data;
}
export type TransformedCounters = Record<CounterNames<AppStatus>, Counter>;
export async function getCounter(names: CounterNames<AppStatus>[]) {
  const data = await api.get<AppResponse<TransformedCounters>>(
    apiRoutes.counter,
    {
      params: { names: names.join(',') },
      headers: {
        Cookie: (await cookies()).toString(),
      },
    },
  );
  return data.data;
}

export async function createDomain(
  dto: z.infer<typeof CreateDomainFormSchema>,
) {
  const parsedCookies = await cookies();
  const { data } = await api.post<AppResponse<Domain>>(apiRoutes.domain, dto, {
    headers: {
      Cookie: parsedCookies.toString(),
    },
  });
  return data;
}

export async function getDomains() {
  const parsedCookies = await cookies();
  const { data } = await api.get<AppResponse<Domain[]>>(apiRoutes.domain, {
    headers: {
      Cookie: parsedCookies.toString(),
    },
  });
  return data;
}

export async function getJsonDatas() {
  const parsedCookies = await cookies();
  const { data } = await api.get<AppResponse<JSONData[]>>(apiRoutes.jsondata, {
    headers: {
      Cookie: parsedCookies.toString(),
    },
  });
  return data;
}

export async function createJsonData(
  dto: z.infer<typeof CreateJsonDataFormSchema>,
) {
  const parsedCookies = await cookies();
  const { data } = await api.post<AppResponse<JSONData[]>>(
    apiRoutes.jsondata,
    dto,
    {
      headers: {
        Cookie: parsedCookies.toString(),
      },
    },
  );
  return data;
}

export async function updateJsonData({
  id,
  dto,
}: {
  dto: z.infer<typeof CreateJsonDataFormSchema>;
  id: string;
}) {
  const parsedCookies = await cookies();
  const { data } = await api.put<AppResponse<JSONData[]>>(
    apiRoutes.jsondata + `/${id}`,
    dto,
    {
      headers: {
        Cookie: parsedCookies.toString(),
      },
    },
  );
  return data;
}

export async function deleteJsonData(id: string) {
  const parsedCookies = await cookies();
  const { data } = await api.delete<AppResponse<JSONData[]>>(
    apiRoutes.jsondata + `/${id}`,
    {
      headers: {
        Cookie: parsedCookies.toString(),
      },
    },
  );
  return data;
}

export async function generateTelegraphLinks(email: string) {
  const parsedCookies = await cookies();
  const { data } = await api.post<
    AppResponse<{
      supportLink: string;
      privacyPolicyLink: string;
    }>
  >(
    apiRoutes.telegraph,
    { email },
    {
      headers: {
        Cookie: parsedCookies.toString(),
      },
    },
  );
  return data;
}

export async function getClicksAnalytics({
  dto,
  skip = 0,
  take = 20,
}: {
  dto: z.infer<typeof AnalyticsClicksSearchFormSchema>;
  skip?: number;
  take?: number;
}) {
  const { data } = await api.get<
    AppResponse<
      Prisma.ClickAnalyticGetPayload<{
        include: { app: true };
      }>[]
    >
  >(apiRoutes.analytics + `?skip=${skip}&take=${take}`, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
    params: dto,
  });
  return data;
}
