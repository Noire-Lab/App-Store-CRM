export const appsRoute = "/apps";
export const accountsRoute = "/accounts";
export const settingssRoute = "/settings";
export const loginRoute = "/login";
export const publicRoutes = [loginRoute];
export const apiRoutes = {
  login: "/api/auth/login",
  logout: "/api/auth/logout",
  register: "/api/auth/register",
  refresh: "/api/auth/refresh",
  changePassword: "/api/auth/change-password",
  apps: "/api/apps",
  user: "/api/users",
  currentUser: "/api/users/current",
  changeName: "/api/users/change-name",
  generateApiKey: "/api/apps/generate-api-key",
  counter: "/api/counter",
  domain: "/api/domain",
  jsondata: "/api/jsondata",
  telegraph: "/api/telegraph",
  analytics: "/api/analytics",
  appstoreconnectPush: "/api/appstoreconnect/push",
  appleAccount: "/api/apple-account",
  telegram: "/api/telegram",
  telegramGroups: "telegram-groups",
} as const;
