'use client';
import { usePathname } from 'next/navigation';
import React, { PropsWithChildren } from 'react';
import { AddAccountButton } from './CreateAccountModal';
import Link from 'next/link';

const apps = '/apps';
const accounts = '/accounts';
const analytics = '/analytics';
const names = {
  [apps]: 'Приложения',
  [accounts]: 'Аккаунты',
  [analytics]: 'Аналитика',
} as const;
const main = 'Главная';

export const Main = ({ children }: PropsWithChildren) => {
  const pathname = usePathname();
  const currentPathValue = (pathname: string) => {
    return names[pathname as keyof typeof names] ?? main;
  };

  return (
    <main className="my-2 mr-2 w-full rounded-xl bg-background">
      <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
        <button
          className="-ml-1 inline-flex h-7 w-7 items-center justify-center rounded-md text-sm font-medium whitespace-nowrap ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
          data-sidebar="trigger"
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
            className="lucide lucide-panel-left"
          >
            <rect width="18" height="18" x="3" y="3" rx="2"></rect>
            <path d="M9 3v18"></path>
          </svg>
          <span className="sr-only">Toggle Sidebar</span>
        </button>
        <div
          data-orientation="vertical"
          role="none"
          className="mr-2 h-4 w-[1px] shrink-0 bg-border"
        ></div>
        <div className="flex w-full items-center justify-between">
          <nav aria-label="breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground sm:gap-2.5">
              <li className="hidden items-center gap-1.5 md:block">
                <Link
                  className="transition-colors hover:text-foreground"
                  href="/apps"
                >
                  Панель управления
                </Link>
              </li>
              <li
                role="presentation"
                aria-hidden="true"
                className="hidden md:block [&amp;>svg]:h-3.5 [&amp;>svg]:w-3.5"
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
                  className="lucide lucide-chevron-right"
                >
                  <path d="m9 18 6-6-6-6"></path>
                </svg>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <span
                  role="link"
                  aria-disabled="true"
                  aria-current="page"
                  className="font-normal text-foreground"
                >
                  {currentPathValue(pathname)}
                </span>
              </li>
            </ol>
          </nav>
          {pathname.includes(accounts) && (
            <div className="ml-auto">
              <AddAccountButton />
            </div>
          )}
        </div>
      </header>

      {children}
    </main>
  );
};
