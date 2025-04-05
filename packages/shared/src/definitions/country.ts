import { Country } from "prisma-package";
import { z } from "zod";

export const CountrySchema: z.ZodType<
  Pick<Country, "flag" | "name" | "iso2" | "iso3">
> = z.object({
  name: z.string(),
  iso2: z.string(),
  iso3: z.string(),
  flag: z.string(),
});
