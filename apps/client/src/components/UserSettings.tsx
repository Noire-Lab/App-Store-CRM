'use client';
import { logout } from '@/app/actions/auth';
import { getUser } from '@/lib';
import { rolesTranslations } from '@crm/shared';
import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { Fragment, useActionState } from 'react';

const settingsPopover = 'settings-popover';

export const UserSettings = () => {
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: getUser,
  });
  const [state, action, pending] = useActionState(logout, undefined);
  const router = useRouter();

  return (
    <Fragment>
      <button
        popoverTarget={settingsPopover}
        data-sidebar="menu-button"
        data-size="lg"
        data-active="false"
        className="peer/menu-button text flex h-11 w-full cursor-pointer items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm font-medium text-muted-foreground ring-sidebar-ring transition-[width,height,padding] outline-none group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-0.5 hover:bg-muted hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:bg-muted data-[state=open]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground [&amp;>span:last-child]:truncate [&amp;>svg]:shrink-0"
        type="submit"
        aria-haspopup="menu"
        aria-expanded="false"
        data-state="closed"
      >
        <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-lg">
          <span className="flex h-full w-full items-center justify-center rounded-lg bg-muted">
            {user?.name?.[0]?.toUpperCase() || ''}
          </span>
        </span>
        <div className="grid flex-1 text-left text-sm leading-tight">
          <span className="truncate font-semibold">{user?.name}</span>
          <span className="truncate text-xs">
            <span> {user?.role && rolesTranslations[user?.role]}</span>
          </span>
        </div>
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
          className="lucide lucide-chevrons-up-down ml-auto size-4"
        >
          <path d="m7 15 5 5 5-5"></path>
          <path d="m7 9 5-5 5 5"></path>
        </svg>
      </button>

      <div
        id={settingsPopover}
        popover="auto"
        className="fixed top-[calc(100dvh-200px)] left-[16px] z-50"
      >
        <div
          data-side="top"
          data-align="end"
          role="menu"
          aria-orientation="vertical"
          data-state="open"
          dir="ltr"
          className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 w-[--radix-dropdown-menu-trigger-width] min-w-56 overflow-hidden rounded-lg border bg-popover p-1 text-popover-foreground shadow-md"
          tabIndex={-1}
          data-orientation="vertical"
        >
          <div className="p-0 text-sm font-normal">
            <div className="flex items-center gap-2 p-2 text-left text-sm">
              <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-lg">
                <span className="flex h-full w-full items-center justify-center rounded-lg bg-muted">
                  {user?.name?.[0]?.toUpperCase() || ''}
                </span>
              </span>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{user?.name}</span>
                <span className="truncate text-xs">
                  <span className="font-medium text-orange-500">
                     {user?.role && rolesTranslations[user?.role]}
                  </span>
                </span>
              </div>
            </div>
          </div>
          <button
            className="w-full"
            popoverTarget={settingsPopover}
            onClick={() => router.push('/user/settings')}
          >
            <div
              role="menuitem"
              className="relative flex cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm transition-colors outline-none select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
              tabIndex={-1}
              data-orientation="vertical"
              data-radix-collection-item=""
            >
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
                className="lucide lucide-settings me-2 size-4"
              >
                <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
              Настройки
            </div>
          </button>

          <div
            role="separator"
            aria-orientation="horizontal"
            className="-mx-1 my-1 h-px bg-muted"
          ></div>
          <form
            action={action}
            popoverTarget={settingsPopover}
            popoverTargetAction="hide"
          >
            <button
              type="submit"
              role="menuitem"
              className="relative flex w-full cursor-pointer items-center rounded-sm px-2 py-1.5 text-sm text-red-500 transition-colors outline-none select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
              tabIndex={-1}
              data-orientation="vertical"
              data-radix-collection-item=""
            >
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
                className="lucide lucide-log-out me-2 size-4"
              >
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                <polyline points="16 17 21 12 16 7"></polyline>
                <line x1="21" x2="9" y1="12" y2="12"></line>
              </svg>
              Выйти из аккаунта
            </button>
          </form>
        </div>
      </div>
    </Fragment>
  );
};
