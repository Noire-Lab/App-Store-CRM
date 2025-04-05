import { z } from "zod";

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
