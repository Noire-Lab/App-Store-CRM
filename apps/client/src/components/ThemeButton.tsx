'use client';
import clsx from 'clsx';
import { changeTheme } from '@/app/actions/theme';
import { FC } from 'react';

export const ThemeButton: FC<{ bg?: boolean }> = ({ bg = true }) => {
  const handleThemeChange = async () => {
    await changeTheme();
  };

  return (
    <button
      onClick={handleThemeChange}
      className={clsx(
        'inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-red-200 text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
        bg && 'bg-secondary hover:bg-secondary/80',
        !bg && 'bg-transparent',
      )}
      type="submit"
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
        className="lucide lucide-sun h-[1.2rem] w-[1.2rem] not-dark:hidden"
      >
        <circle cx="12" cy="12" r="4"></circle>
        <path d="M12 2v2"></path>
        <path d="M12 20v2"></path>
        <path d="m4.93 4.93 1.41 1.41"></path>
        <path d="m17.66 17.66 1.41 1.41"></path>
        <path d="M2 12h2"></path>
        <path d="M20 12h2"></path>
        <path d="m6.34 17.66-1.41 1.41"></path>
        <path d="m19.07 4.93-1.41 1.41"></path>
      </svg>
      <span className="sr-only not-dark:hidden">Switch to light mode</span>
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
        className="lucide lucide-moon h-[1.2rem] w-[1.2rem] dark:hidden"
      >
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
      </svg>
      <span className="sr-only dark:hidden">Switch to dark mode</span>
    </button>
  );
};
