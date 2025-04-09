import { Chip } from "@/components/ui/Chip";
import { appsRoute } from "@/lib";
import { getLatestAppStatus } from "@crm/shared";
import clsx from "clsx";
import Link from "next/link";
import { Prisma } from "prisma-package";
import { FC } from "react";

export const AppItem: FC<{
  app: Prisma.AppGetPayload<{
    include: {
      domain: true;
      geo: true;
      geoBlocked: true;
      user: true;
      appleAccount: true;
      appStatusHistory: true;
    };
  }>;
}> = ({
  app: {
    icon,
    name,
    linkedToCrm,
    appStatusHistory,
    appleAccount,
    bundleId,
    id,
  },
}) => {
  const status = getLatestAppStatus(appStatusHistory);
  const href = `${appsRoute}/${id}?tab=general`;
  const Component = linkedToCrm ? Link : "div";
  const props = linkedToCrm ? { href } : {};

  return ( //@ts-ignore
    <Component  
      {...props}
      className="w-full"
    >
      <div className="grid grid-cols-[auto_1fr] gap-3 rounded-lg bg-muted/50 p-3 hover:bg-muted/75">
        {icon && (
          <span className="relative flex size-14 shrink-0 overflow-hidden rounded-xl">
            <img
              className="aspect-square h-full w-full"
              src={icon}
              loading="lazy"
              decoding="async"
            />
          </span>
        )}

        {!icon && (
          <span className="relative flex shrink-0 overflow-hidden rounded-xl size-14">
            <span className="flex h-full w-full items-center justify-center bg-muted rounded-xl">
              {name[0].toUpperCase()}
            </span>
          </span>
        )}

        <div className="grid">
          <div className="flex min-w-0 justify-between truncate">
            <span className="flex min-w-0 items-center gap-2 truncate font-medium">
              <span className="min-w-0 truncate">{name}</span>
            </span>
            {status && <Chip status={status.appStoreState} />}
          </div>
          <span className="flex text-xs text-muted-foreground">
            <span className="min-w-0 truncate">{bundleId}</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-dot size-4 text-muted-foreground"
            >
              <circle cx="12.1" cy="12.1" r="1"></circle>
            </svg>
            <span className="truncate">
              Аккаунт: {appleAccount?.count ?? 0}
            </span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-dot 3xl:hidden size-4 text-muted-foreground"
            >
              <circle cx="12.1" cy="12.1" r="1"></circle>
            </svg>
            <span
              className={clsx(
                "3xl:hidden truncate",
                linkedToCrm && "text-green-500"
              )}
            >
              {linkedToCrm ? "Привязано" : "Не привязано"}
            </span>
          </span>
        </div>
      </div>
    </Component>
  );
};
