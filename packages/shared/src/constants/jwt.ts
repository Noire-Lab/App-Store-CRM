import { DAY, MINUTE } from "./time";

export const accessLifeMultiplier = 15 as const;
export const refreshLifeMultiplier = 30 as const;
export const refreshStrategyName = "jwt" as const;
export const accessStrategyName = "jwt" as const;

export const accessCookieName = "accessToken" as const;
export const refreshCookieName = "refreshToken" as const;

export const accessJwtLife = `${accessLifeMultiplier}m`;
export const refreshJwtLife = `${refreshLifeMultiplier}d`;
export const accessCookieLife = accessLifeMultiplier * MINUTE;
export const refreshCookieLife = refreshLifeMultiplier * DAY;
