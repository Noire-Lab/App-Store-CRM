import { RoleAccess } from "prisma-package"

export const rolesTranslations: Record<RoleAccess, string> = {
  [RoleAccess.ADMIN]: "Админ",
  [RoleAccess.MODERATOR]: "Модератор",
  [RoleAccess.USER]: "Пользователь",
};