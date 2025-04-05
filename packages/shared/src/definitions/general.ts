import { z } from "zod";

export const uuidWithoutHyphensLength = 32;
export const uuidLength = 36;

export const sortByZod = z.enum(["name", "createdAt"]).optional();
export const sortOrderZod = z.enum(["asc", "desc"]).optional();

export const passwordZod = z
  .string()
  // .min(8, { message: 'Пароль должен содержать не менее 8 символов.' })
  // .regex(/[a-zA-Z]/, {
  //   message: 'Пароль должен содержать хотя бы одну букву.',
  // })
  .regex(/[0-9]/, { message: 'Пароль должен содержать хотя бы одну цифру.' })
  .trim();

export const emailZod = z
  .string()
  .email({ message: "Пожалуйста, введите корректный email." })
  .trim();

export const domainUrlZod = z
  .string()
  .trim()
  .url({ message: "Ссылка должна быть корректной." });

export const isValidJson = (str: string): boolean => {
  try {
    JSON.parse(str);
    return true;
  } catch (e) {
    return false;
  }
};
