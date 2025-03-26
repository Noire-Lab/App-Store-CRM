import {
  Country,
  Domain,
  App,
  ApiAnswerType,
  ApiAnswerTypeAction,
  RoleAccess,
} from "prisma-package";
import { z } from "zod";

const passwordZod = z
  .string()
  // .min(8, { message: 'Пароль должен содержать не менее 8 символов.' })
  // .regex(/[a-zA-Z]/, {
  //   message: 'Пароль должен содержать хотя бы одну букву.',
  // })
  // .regex(/[0-9]/, { message: 'Пароль должен содержать хотя бы одну цифру.' })
  .trim();

export const LoginFormSchema = z.object({
  email: z
    .string()
    .email({ message: "Пожалуйста, введите корректный email." })
    .trim(),
  password: passwordZod,
});

export const RegisterFormSchema = z.object({
  name: z.string().trim(),
  role: z.nativeEnum(RoleAccess),
  email: z
    .string()
    .email({ message: "Пожалуйста, введите корректный email." })
    .trim(),
  password: passwordZod,
});

export const ChangeNameFormSchema = z.object({
  username: z
    .string()
    .min(2, { message: "Имя должно содержать не менее 2 символов." })
    .max(100, { message: "Имя должно содержать максимум 100 символов." })
    .trim(),
});

export const ChangePasswordFormSchema = z.object({
  oldPassword: passwordZod,
  newPassword: passwordZod,
  confirmPassword: passwordZod,
});

export const AddAccountFormSchema = z
  .object({
    email: z.string().email({ message: "Введите верную почту" }).trim(),
    password: passwordZod,
    geo: z.string().nonempty().trim(),
    notes: z.string().trim().optional(),
    loginWithApple: z.boolean().optional(),
    issuerId: z.string().nonempty().trim().optional(),
    keyId: z.string().nonempty().trim().optional(),
    privateKey: z.string().nonempty().trim().optional(),
  })
  .refine(
    (data) => {
      if (data.loginWithApple) {
        return data.issuerId;
      }
      return true;
    },
    {
      message: "ISSUER ID обязательное поле",
      path: ["issuerId"],
    }
  )
  .refine(
    (data) => {
      if (data.loginWithApple) {
        return data.keyId;
      }
      return true;
    },
    {
      message: "KEY ID обязательное поле",
      path: ["keyId"],
    }
  )
  .refine(
    (data) => {
      if (data.loginWithApple) {
        return data.privateKey;
      }
      return true;
    },
    {
      message: "Private Key обязательное поле",
      path: ["privateKey"],
    }
  );

export const sortByZod = z.enum(["name", "createdAt"]).optional();
export const sortOrderZod = z.enum(["asc", "desc"]).optional();

export const AppsSearchFormSchema = z
  .object({
    name: z.string().trim().optional(),
    username: z.string().trim().optional(),
    apiKey: z.string().trim().optional(),
    domain: z.string().trim().optional().nullable(),
    sortBy: sortByZod,
    sortOrder: sortOrderZod,
  })
  .refine(
    (data) => {
      if (data.sortBy || data.sortOrder) {
        return data.sortOrder && data.sortBy;
      }
      return true;
    },
    {
      message: "Required both at the same time when one is provided",
      path: ["sortOrder", "sortBy"],
    }
  );

const uuidWithoutHyphensLenght = 32;
export const CreateAppFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Имя должно содержать не менее 2 символов." })
    .max(120, { message: "Имя должно содержать максимум 120 символов." })
    .trim(),
  apiKey: z
    .string()
    .length(uuidWithoutHyphensLenght, { message: "Ключ не верный." })
    .trim(),
  apiLink: z
    .string()
    .min(2, { message: "Ссылка должна содержать не менее 10 символов." })
    .max(1000, { message: "Ссылка должна содержать максимум 1000 символов." })
    .trim(),
  notes: z
    .string()
    .max(6000, { message: "Заметки должны содержать максимум 6000 символов." })
    .trim()
    .optional(),
  apiClickLink: z
    .string()
    .min(2, { message: "Ссылка должна содержать не менее 10 символов." })
    .max(1000, { message: "Ссылка должна содержать максимум 1000 символов." })
    .trim(),
});

const urlDomain = z
  .string()
  .trim()
  .url({ message: "Ссылка должна быть корректной." });

const CountrySchema: z.ZodType<
  Pick<Country, "flag" | "name" | "iso2" | "iso3">
> = z.object({
  name: z.string(),
  iso2: z.string(),
  iso3: z.string(),
  flag: z.string(),
});

export const UpdateAppFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Имя должно содержать не менее 2 символов." })
    .max(120, { message: "Имя должно содержать максимум 120 символов." })
    .trim()
    .optional(),
  apiKey: z
    .string()
    .length(uuidWithoutHyphensLenght, { message: "Ключ не верный." })
    .trim(),
  apiLink: z
    .string()
    .min(2, { message: "Ссылка должна содержать не менее 10 символов." })
    .max(1000, { message: "Ссылка должна содержать максимум 1000 символов." })
    .trim(),
  apiClickLink: z
    .string()
    .min(2, { message: "Ссылка должна содержать не менее 10 символов." })
    .max(1000, { message: "Ссылка должна содержать максимум 1000 символов." })
    .trim(),
  notes: z
    .string()
    .max(6000, { message: "Заметки должны содержать максимум 6000 символов." })
    .trim()
    .optional(),
  mainLink: z.string().optional(),
  appStoreLink: z.string().optional(),
  geo: z.array(CountrySchema).optional(),
  geoBlocked: z.array(CountrySchema).optional(),
  isAllGeoAllowed: z.boolean(),
  apiAnswerType: z.nativeEnum(ApiAnswerType),
  contactEmail: z.string().email().trim().optional(),
  supportLink: z.string().trim().optional(),
  privacyPolicyLink: z.string().trim().optional(),
  domain: urlDomain,
  apiAnswerTypeJsonUser: z
    .string()
    .trim()
    .refine((content) => isValidJson(content), {
      message: "Неверный формат JSON",
    })
    .optional(),
  apiAnswerTypeJsonModerator: z
    .string()
    .trim()
    .refine((content) => isValidJson(content), {
      message: "Неверный формат JSON",
    })
    .optional(),
  apiAnswerTypeLanding: z.string().trim().optional(),
  apiAnswerTypeAction: z.nativeEnum(ApiAnswerTypeAction),

  apiAnswerTypeActionText: z.string().trim().optional(),
  apiAnswerTypeActionRedirect: z.string().url().trim().optional(),
});

export const CreateDomainFormSchema = z.object({
  url: urlDomain,
}) satisfies z.ZodType<Pick<Domain, "url">>;

const isValidJson = (str: string): boolean => {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
};

export const CreateJsonDataFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, { message: "Имя должно содержать не менее 2 символов." }),
  content: z
    .string()
    .trim()
    .refine((content) => isValidJson(content), {
      message: "Неверный формат JSON",
    }),
});

export const AnalyticsClicksSearchFormSchema = z.object({
  clickId: z.string().trim().optional(),
  ip: z.string().trim().optional(),
  country: z.string().trim().optional(),
  deviceType: z.string().trim().optional(),
  deviceModel: z.string().trim().optional(),
  browser: z.string().trim().optional(),
  os: z.string().trim().optional(),
  provider: z.string().trim().optional(),
  appleModerator: z.boolean().optional(),
  bot: z.boolean().optional(),
});

export const PushFormSchema = z.object({
  keyP8: z.string().trim(),
  teamId: z.string().trim(),
  keyId: z.string().trim(),
  bundleId: z.string().trim(),
});
