"use client";
import {
  AppleAccountSearchFormSchema,
  AppResponse,
  countries,
  CreateAppleAccountFormSchema,
  LoginFormSchema,
  PushFormSchema,
  RegisterFormSchema,
  UpdateAppleAccountFormSchema,
} from "@crm/shared";
import { AppleAccount, Prisma, User } from "prisma-package";
import { z } from "zod";
import { api } from "./api";
import { apiRoutes } from "./routes";

export async function login(dto: z.infer<typeof LoginFormSchema>) {
  const { data } = await api.post(apiRoutes.login, dto);
  return data;
}

export async function register(dto: z.infer<typeof RegisterFormSchema>) {
  const { data } = await api.post(apiRoutes.register, dto);
  return data;
}

export async function pushNotifications(
  dto: z.infer<typeof PushFormSchema>
) {
  const { data } = await api.post(apiRoutes.push, dto);
  return data;
}

export async function getAppleAccounts(
  dto?: z.infer<typeof AppleAccountSearchFormSchema>
) {
  const { data } = await api.get<
    AppResponse<
      Prisma.AppleAccountGetPayload<{
        include: { app: true };
      }>[]
    >
  >(apiRoutes.appleAccount, {
    params: dto,
  });
  return data;
}

export async function createAppleAccount({
  loginWithApple,
  geo,
  ...dto
}: z.infer<typeof CreateAppleAccountFormSchema>) {
  const { name, ...country } = countries.find(({ name }) => name === geo)!;
  const { data } = await api.post(
    apiRoutes.appleAccount,
    Object.assign(dto, country, { country: name })
  );
  return data;
}

export async function getAppleAccount(id: string) {
  const { data } = await api.get<AppResponse<AppleAccount>>(
    apiRoutes.appleAccount + `/${id}`
  );
  return data;
}

export async function editAppleAccount({
  id,
  dto: { loginWithApple, geo, ...dto },
}: {
  id: string;
  dto: z.infer<typeof UpdateAppleAccountFormSchema>;
}) {
  const { name, ...country } = countries.find(({ name }) => name === geo)!;
  const { data } = await api.put(
    apiRoutes.appleAccount + `/${id}`,
    Object.assign(dto, country, { country: name })
  );
  return data;
}

export async function deleteAppleAccount(id: string) {
  const { data } = await api.delete(apiRoutes.appleAccount + `/${id}`);
  return data;
}

export async function getTelegramLink() {
  const { data } = await api.get<string>(apiRoutes.telegram);
  return data;
}

export async function deleteTelegramLink(id: string) {
  const { data } = await api.delete(apiRoutes.telegram + `/${id}`);
  return data;
}

export async function getTelegramGroups() {
  const { data } = await api.get<AppResponse>(apiRoutes.telegramGroups);
  return data;
}
