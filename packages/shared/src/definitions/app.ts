import { ApiAnswerType, ApiAnswerTypeAction, Domain } from "prisma-package";
import { z } from "zod";
import { CountrySchema } from "./country";
import {
  domainUrlZod,
  emailZod,
  isValidJson,
  sortByZod,
  sortOrderZod,
  uuidWithoutHyphensLength,
} from "./general";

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

export const CreateAppFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Имя должно содержать не менее 2 символов." })
    .max(120, { message: "Имя должно содержать максимум 120 символов." })
    .trim(),
  apiKey: z
    .string()
    .length(uuidWithoutHyphensLength, { message: "Ключ не верный." })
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

export const UpdateAppFormSchema = z.object({
  name: z
    .string()
    .min(2, { message: "Имя должно содержать не менее 2 символов." })
    .max(120, { message: "Имя должно содержать максимум 120 символов." })
    .trim()
    .optional(),
  apiKey: z
    .string()
    .length(uuidWithoutHyphensLength, { message: "Ключ не верный." })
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
  contactEmail: emailZod.optional(),
  supportLink: z.string().trim().optional(),
  privacyPolicyLink: z.string().trim().optional(),
  domain: domainUrlZod,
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
  url: domainUrlZod,
}) satisfies z.ZodType<Pick<Domain, "url">>;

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
