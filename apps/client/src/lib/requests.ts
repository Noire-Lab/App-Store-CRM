"use server";
import {
  accessCookieName,
  AnalyticsClicksSearchFormSchema,
  AppResponse,
  AppsSearchFormSchema,
  ChangePasswordFormSchema,
  CounterNames,
  CreateAppFormSchema,
  CreateDomainFormSchema,
  CreateJsonDataFormSchema,
  refreshCookieName,
  TimeRange,
  UpdateAppFormSchema,
} from "@crm/shared";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import {
  App,
  AppStatus,
  Counter,
  Domain,
  JsonData,
  Prisma,
  User,
} from "prisma-package";
import { z } from "zod";
import { api } from "./api";
import { apiRoutes, loginRoute } from "./routes";

export async function getUser() {
  const parsedCookies = await cookies();
  const { data, status } = await api.get<Omit<User, "password">>(
    apiRoutes.currentUser,
    {
      headers: {
        Cookie: (await cookies()).toString(),
      },
    }
  );
  if (status >= 400) {
    parsedCookies.delete(accessCookieName);
    parsedCookies.delete(refreshCookieName);
    redirect(loginRoute);
  }
  return data;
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
    }
  );
  return data.data;
}

export async function changePassword(
  dto: z.infer<typeof ChangePasswordFormSchema>
) {
  const data = await api.put(apiRoutes.changePassword, dto, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
  });
  return data.data;
}

export async function getApps(
  params?: z.infer<typeof AppsSearchFormSchema> & { linkedToCrm: boolean }
) {
  const { data } = await api.get<
    AppResponse<
      Prisma.AppGetPayload<{
        include: {
          domain: true;
          geo: true;
          geoBlocked: true;
          user: true;
          appleAccount: true;
          appStatusHistory: true;
        };
      }>[]
    >
  >(apiRoutes.apps, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
    params,
  });
  return data;
}

export async function getApp(id: string) {
  const { data } = await api.get<
    AppResponse<
      Prisma.AppGetPayload<{
        include: {
          domain: true;
          geo: true;
          geoBlocked: true;
          appStatusHistory: true;
          appleAccount: true;
        };
      }>
    >
  >(apiRoutes.apps + `/${id}`, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
  });
  return data;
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
      params: { names: names.join(",") },
      headers: {
        Cookie: (await cookies()).toString(),
      },
    }
  );
  return data.data;
}

export async function createDomain(
  dto: z.infer<typeof CreateDomainFormSchema>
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
  const { data } = await api.get<AppResponse<JsonData[]>>(apiRoutes.jsondata, {
    headers: {
      Cookie: parsedCookies.toString(),
    },
  });
  return data;
}

export async function createJsonData(
  dto: z.infer<typeof CreateJsonDataFormSchema>
) {
  const parsedCookies = await cookies();
  const { data } = await api.post<AppResponse<JsonData[]>>(
    apiRoutes.jsondata,
    dto,
    {
      headers: {
        Cookie: parsedCookies.toString(),
      },
    }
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
  const { data } = await api.put<AppResponse<JsonData[]>>(
    apiRoutes.jsondata + `/${id}`,
    dto,
    {
      headers: {
        Cookie: parsedCookies.toString(),
      },
    }
  );
  return data;
}

export async function deleteJsonData(id: string) {
  const parsedCookies = await cookies();
  const { data } = await api.delete<AppResponse<JsonData[]>>(
    apiRoutes.jsondata + `/${id}`,
    {
      headers: {
        Cookie: parsedCookies.toString(),
      },
    }
  );
  return data;
}

export async function generateTelegraphLinks(dto: {
  id: string;
  email: string;
}) {
  const parsedCookies = await cookies();
  const { data } = await api.post<
    AppResponse<{
      supportUrl: string;
      privacyPolicyUrl: string;
    }>
  >(
    apiRoutes.telegraph + `/${dto.id}`,
    { email: dto.email },
    {
      headers: {
        Cookie: parsedCookies.toString(),
      },
    }
  );
  return data;
}

export async function getClicksAnalytics({
  id,
  dto,
  skip = 0,
  take = 20,
}: {
  id?: string;
  dto?: z.infer<typeof AnalyticsClicksSearchFormSchema> & {
    startDate?: string;
    endDate?: string;
    timeRange?: TimeRange;
  };
  skip?: number;
  take?: number;
}) {
  const { data } = await api.get<
    AppResponse<
      Prisma.ClickAnalyticGetPayload<{
        include: { app: true };
      }>[]
    >
  >(apiRoutes.analytics + (id ? `/${id}` : "") + `?skip=${skip}&take=${take}`, {
    headers: {
      Cookie: (await cookies()).toString(),
    },
    params: dto,
  });
  return data;
}
