import { AppleAccountStatus } from "prisma-package";
import { z } from "zod";
import { countries } from "../constants/countries";
import { emailZod, passwordZod } from "./general";

export const AppleAccountSearchFormSchema = z.object({
  email: z.string().optional(),
  status: z.nativeEnum(AppleAccountStatus).optional(),
});

const CreateAppleAccountBaseSchema = z.object({
  email: emailZod,
  password: passwordZod,
  geo: z.string().nonempty().trim(),
  notes: z.string().trim().optional(),
  loginWithApple: z.boolean().optional(),
});

const AppleLoginSchema = z.object({
  issuerId: z.string().min(36).trim(),
  keyId: z.string().min(10).trim(),
  privateKey: z.string().min(216).trim(),
  teamId: z.string().min(10).trim(),
});

export const CreateAppleAccountFormSchema = CreateAppleAccountBaseSchema.and(
  z.union([
    z.object({ loginWithApple: z.literal(false) }),
    z.object({ loginWithApple: z.literal(true) }).and(AppleLoginSchema),
  ])
).refine(
  (data) => {
    const country = countries.find(({ name }) => name === data.geo);
    return !!country;
  },
  {
    message: "Страна не найдена",
    path: ["geo"],
  }
);

export const UpdateAppleAccountFormSchema = CreateAppleAccountBaseSchema.and(
  AppleLoginSchema
).refine(
  (data) => {
    const country = countries.find(({ name }) => name === data.geo);
    return !!country;
  },
  {
    message: "Страна не найдена",
    path: ["geo"],
  }
);

export const PushFormSchema = z.object({
  privateKey: z.string().trim(),
  teamId: z.string().trim(),
  keyId: z.string().trim(),
  bundleId: z.string().trim(),
});
