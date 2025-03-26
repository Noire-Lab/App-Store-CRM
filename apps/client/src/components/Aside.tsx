'use client';
import Link from 'next/link';
import { Tabs } from './Tabs';
import { ThemeButton } from './ThemeButton';
import { UserSettings } from './UserSettings';
import { useQuery } from '@tanstack/react-query';
import { getUser } from '@/lib';

export const Aside = () => {
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: getUser,
  });

  return (
    // min-w-[--sidebar-width]
    <aside className="">
      <div
        className="group peer hidden text-sidebar-foreground md:block"
        data-state="expanded"
        data-collapsible=""
        data-variant="inset"
        data-side="left"
      >
        {/* w-[--sidebar-width] */}
        <div className="relative h-svh w-[288px] bg-transparent transition-[width] duration-200 ease-linear group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4))] group-data-[collapsible=offcanvas]:w-0 group-data-[side=right]:rotate-180"></div>
        {/* w-[--sidebar-width] */}
        <div className="fixed inset-y-0 left-0 z-10 hidden h-svh w-[288px] p-2 transition-[left,right,width] duration-200 ease-linear group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)_+_theme(spacing.4)_+2px)] group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)] md:flex">
          <div
            data-sidebar="sidebar"
            className="bg-sidebar h-full w-full flex-col group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow sm:flex"
          >
            <div data-sidebar="header" className="flex flex-col gap-2 p-2">
              <ul
                data-sidebar="menu"
                className="flex w-full min-w-0 flex-col gap-1"
              >
                <li
                  data-sidebar="menu-item"
                  className="group/menu-item relative"
                >
                  <div
                    className="peer/menu-button text flex h-13 w-full items-center justify-between gap-2 overflow-hidden rounded-md p-2 text-left text-sm font-medium text-muted-foreground ring-sidebar-ring transition-[width,height,padding] outline-none group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 group-data-[collapsible=icon]:!size-9 group-data-[collapsible=icon]:!p-0 hover:bg-muted hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-muted active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:shrink-0"
                    data-sidebar="menu-button"
                    data-size="lg"
                    data-active="false"
                  >
                    <Link className="flex items-center" href="/apps">
                      <div className="relative">
                        {/* <img
                          alt="logo"
                          loading="lazy"
                          width="40"
                          height="40"
                          decoding="async"
                          className="rounded-lg"
                          style={{ color: 'transparent' }}
                          src="/images/logo.webp"
                        /> */}
                      </div>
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
            <div
              data-sidebar="content"
              className="flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden"
            >
              <div
                data-sidebar="group"
                className="relative flex w-full min-w-0 flex-col p-2"
              >
                <div
                  data-sidebar="group-label"
                  className="flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 uppercase ring-sidebar-ring transition-[margin,opa] duration-200 ease-linear outline-none group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0"
                >
                  Панель управления
                </div>
                <Tabs />
              </div>
            </div>
            <div
              data-sidebar="footer"
              className="flex flex-col gap-2 space-y-5 p-2"
            >
              <ul
                data-sidebar="menu"
                className="flex w-full min-w-0 flex-col gap-1"
              >
                <li
                  data-sidebar="menu-item"
                  className="group/menu-item relative"
                >
                  <UserSettings />
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
