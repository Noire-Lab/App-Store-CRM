'use client';
import clsx from 'clsx';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';

export const Tabs = () => {
  const pathname = usePathname();
  return (
    <div data-sidebar="group-content" className="w-full text-sm">
      <ul data-sidebar="menu" className="flex w-full min-w-0 flex-col gap-1">
        <li data-sidebar="menu-item" className="group/menu-item relative">
          <Link
            className={clsx(
              'peer/menu-button text group/button flex h-9 w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm font-medium text-muted-foreground ring-sidebar-ring transition-[width,height,padding] outline-none group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:shrink-0',
              pathname.includes('/apps') &&
                'bg-sidebar-accent text-sidebar-accent-foreground',
            )}
            data-sidebar="menu-button"
            data-size="lg"
            data-active="false"
            data-state="closed"
            href="/apps"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              className={clsx(
                'size-6 fill-blue-500 group-hover/button:fill-sidebar-accent-foreground',
                pathname.includes('/apps') && 'fill-sidebar-accent-foreground',
              )}
            >
              <path
                d="M2 6.5c0-2.121 0-3.182.659-3.841S4.379 2 6.5 2s3.182 0 3.841.659S11 4.379 11 6.5s0 3.182-.659 3.841S8.621 11 6.5 11s-3.182 0-3.841-.659S2 8.621 2 6.5M13 17.5c0-2.121 0-3.182.659-3.841S15.379 13 17.5 13s3.182 0 3.841.659S22 15.379 22 17.5s0 3.182-.659 3.841S19.621 22 17.5 22s-3.182 0-3.841-.659S13 19.621 13 17.5"
                opacity="0.5"
              ></path>
              <path d="M2 17.5c0-2.121 0-3.182.659-3.841S4.379 13 6.5 13s3.182 0 3.841.659S11 15.379 11 17.5s0 3.182-.659 3.841S8.621 22 6.5 22s-3.182 0-3.841-.659S2 19.621 2 17.5M13 6.5c0-2.121 0-3.182.659-3.841S15.379 2 17.5 2s3.182 0 3.841.659S22 4.379 22 6.5s0 3.182-.659 3.841S19.621 11 17.5 11s-3.182 0-3.841-.659S13 8.621 13 6.5"></path>
            </svg>
            <span>Приложения</span>
          </Link>
        </li>

        <li data-sidebar="menu-item" className="group/menu-item relative">
          <Link
            className={clsx(
              'peer/menu-button text group/button flex h-9 w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm font-medium text-muted-foreground ring-sidebar-ring transition-[width,height,padding] outline-none group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:shrink-0',
              pathname.includes('/accounts') &&
                'bg-sidebar-accent text-sidebar-accent-foreground',
            )}
            data-sidebar="menu-button"
            data-size="lg"
            data-active="false"
            data-state="closed"
            href="/accounts"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              className={clsx(
                'size-6 fill-blue-500 group-hover/button:fill-sidebar-accent-foreground',
                pathname.includes('/accounts') &&
                  'fill-sidebar-accent-foreground',
              )}
            >
              <path
                d="M2 12c0-4.714 0-7.071 1.464-8.536C4.93 2 7.286 2 12 2s7.071 0 8.535 1.464C22 4.93 22 7.286 22 12s0 7.071-1.465 8.535C19.072 22 16.714 22 12 22s-7.071 0-8.536-1.465C2 19.072 2 16.714 2 12"
                opacity="0.5"
              ></path>
              <path
                fillRule="evenodd"
                d="M18 9.776a3.784 3.784 0 0 1-3.792 3.776c-.382 0-1.252-.088-1.675-.439l-.529.527c-.311.31-.227.401-.089.551.058.063.125.136.177.24 0 0 .441.614 0 1.229-.264.351-1.005.843-1.851 0l-.177.175s.53.615.088 1.23c-.264.351-.97.702-1.587.088l-.617.614c-.423.422-.94.176-1.146 0l-.53-.527c-.493-.491-.205-1.024 0-1.229l4.586-4.566s-.441-.703-.441-1.669A3.784 3.784 0 0 1 14.208 6 3.784 3.784 0 0 1 18 9.776m-3.792 1.317c.73 0 1.323-.59 1.323-1.317a1.32 1.32 0 0 0-1.323-1.317c-.73 0-1.322.59-1.322 1.317a1.32 1.32 0 0 0 1.322 1.317"
                clipRule="evenodd"
              ></path>
            </svg>

            <span>Аккаунты</span>
          </Link>
        </li>

        <li
          data-sidebar="menu-item"
          className="group/menu-item group/collapsible relative"
          data-state="open"
        >
          <Link
            className={clsx(
              'peer/menu-button text group/button flex h-9 w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm font-medium text-muted-foreground ring-sidebar-ring transition-[width,height,padding] outline-none group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 group-data-[collapsible=icon]:!size-10 group-data-[collapsible=icon]:!p-2 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:shrink-0',
              pathname.includes('/analytics') &&
                'bg-sidebar-accent text-sidebar-accent-foreground',
            )}
            data-sidebar="menu-button"
            data-size="lg"
            data-active="false"
            type="button"
            aria-controls="radix-:Rsqb7qkq:"
            aria-expanded="true"
            data-state="open"
            href="/analytics"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              className={clsx(
                'size-6 fill-blue-500 group-hover/button:fill-sidebar-accent-foreground',
                pathname.includes('/analytics') &&
                  'fill-sidebar-accent-foreground',
              )}
            >
              <path
                d="M6.222 4.601a9.5 9.5 0 0 1 1.395-.771c1.372-.615 2.058-.922 2.97-.33.913.59.913 1.56.913 3.5v1.5c0 1.886 0 2.828.586 3.414s1.528.586 3.414.586H17c1.94 0 2.91 0 3.5.912.592.913.285 1.599-.33 2.97a9.5 9.5 0 0 1-10.523 5.435A9.5 9.5 0 0 1 6.222 4.601"
                opacity="0.5"
              ></path>
              <path d="M21.446 7.069a8.03 8.03 0 0 0-4.515-4.515C15.389 1.947 14 3.344 14 5v4a1 1 0 0 0 1 1h4c1.657 0 3.053-1.39 2.446-2.931"></path>
            </svg>
            <span>Аналитика</span>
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
              className="lucide lucide-chevron-right ml-auto size-4 transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90"
            >
              <path d="m9 18 6-6-6-6"></path>
            </svg>
          </Link>
          <div data-state="open">
            <ul
              data-sidebar="menu-sub"
              className="mx-3.5 me-0 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5 pe-0 group-data-[collapsible=icon]:hidden"
            >
              <li>
                <Link
                  className={clsx(
                    'flex h-7 min-w-0 -translate-x-px text-muted-foreground items-center gap-2 overflow-hidden rounded-md px-2 text-sm  ring-sidebar-ring outline-none group-data-[collapsible=icon]:hidden hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground [&amp;>span:last-child]:truncate [&amp;>svg]:size-4 [&amp;>svg]:shrink-0 [&amp;>svg]:text-sidebar-accent-foreground',
                    pathname.includes('/search') &&
                      'bg-sidebar-accent text-sidebar-accent-foreground',
                  )}
                  data-sidebar="menu-sub-button"
                  data-size="md"
                  href="/analytics/search?page=1"
                >
                  <span>Поиск кликов</span>
                </Link>
              </li>
            </ul>
          </div>
        </li>
      </ul>
    </div>
  );
};
