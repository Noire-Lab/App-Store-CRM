"use client";
import { AsideTabs } from "@/components/AsideTabs";
import { ThemeButton } from "@/components/ThemeButton";
import { UserSettings } from "@/components/UserSettings";
import { useMobileMenuStore } from "@/store/mobile.menu.store";
import clsx from "clsx";
import Link from "next/link";
import { useLayoutEffect } from "react";

export const Aside = () => {
  const open = useMobileMenuStore((s) => s.open);
  const setOpen = useMobileMenuStore((s) => s.setOpen);

  useLayoutEffect(() => {
    const handleResize = () => {
      if (window.matchMedia("(max-width: 768px)").matches && open) {
        document.documentElement.classList.add("overflow-hidden");
      } else {
        document.documentElement.classList.remove("overflow-hidden");
      }
    };

    handleResize();

    return () => {
      document.documentElement.classList.remove("overflow-hidden");
    };
  }, [open]);

  return (
    <aside className={clsx(!open && "hidden", "text-sidebar-foreground")}>
      <div
        id="mobile-menu-background"
        onClick={() => setOpen(false)}
        className={clsx(
          "max-md:bg-black/80 max-md:backdrop-blur-sm",
          "h-dvh max-md:absolute max-md:inset-0 md:w-[280px] max-md:min-w-dvw md:pointer-events-none",
          "relative z-10 bg-transparent transition-[width] duration-200 ease-linear"
        )}
      />

      <div
        className={clsx(
          "w-[280px]",
          "bg-sidebar-background fixed inset-y-0 left-0 z-10 p-2 transition-[left,right,width] duration-200 ease-linear md:flex"
        )}
      >
        <div className="h-full w-full flex-col flex">
          <div className="flex flex-col gap-2 p-2">
            <ul className="flex w-full min-w-0 flex-col gap-1">
              <li className="group/menu-item relative">
                <div className="peer/menu-button text flex h-13 w-full items-center justify-between gap-2 overflow-hidden rounded-md p-2 text-left text-sm font-medium text-muted-foreground ring-sidebar-ring transition-[width,height,padding] outline-none group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 group-data-[collapsible=icon]:!size-9 group-data-[collapsible=icon]:!p-0 hover:bg-muted hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-muted active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:shrink-0">
                  <Link className="flex items-center" href="/apps">
                    <div className="relative"></div>
                    <div className="ml-3 grid text-left text-base leading-tight text-foreground">
                      <span className="truncate text-sm font-semibold">
                        CRM SYSTEM
                      </span>
                      <span className="truncate text-xs"></span>
                    </div>
                  </Link>
                  <ThemeButton />
                </div>
              </li>
            </ul>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto ">
            <div className="relative flex w-full min-w-0 flex-col p-2">
              <div className="flex h-8 shrink-0 truncate items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 uppercase ring-sidebar-ring transition-[margin,opa] duration-200 ease-linear outline-none group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0">
                Панель управления
              </div>
              <AsideTabs />
            </div>
          </div>

          <div className="flex flex-col gap-2 space-y-5 p-2">
            <ul className="flex w-full min-w-0 flex-col gap-1">
              <li className="group/menu-item relative">
                <UserSettings />
              </li>
            </ul>
          </div>
        </div>
      </div>
    </aside>
  );
};
