import { UpdateAppFormSchema } from "@crm/shared";
import { Prisma } from "prisma-package";
import { Control } from "react-hook-form";
import { z } from "zod";

export interface TabProps {
  control: Control<z.infer<typeof UpdateAppFormSchema>>;
  app: Prisma.AppGetPayload<{
    include: {
      domain: true;
      geo: true;
      geoBlocked: true;
      appStatusHistory: true;
      appleAccount: true;
    };
  }>;
}
