import { z } from "zod";
import { emailZod, passwordZod } from "./general";
import { RoleAccess } from "prisma-package";

export const LoginFormSchema = z.object({
  email: emailZod,
  password: passwordZod,
});

export const RegisterFormSchema = z.object({
  name: z.string().trim(),
  role: z.nativeEnum(RoleAccess),
  email: emailZod,
  password: passwordZod,
});

export const ChangePasswordFormSchema = z.object({
  oldPassword: passwordZod,
  newPassword: passwordZod,
  confirmPassword: passwordZod,
});

export const ChangeNameFormSchema = z.object({
  username: z
    .string()
    .min(2, { message: "Имя должно содержать не менее 2 символов." })
    .max(100, { message: "Имя должно содержать максимум 100 символов." })
    .trim(),
});
