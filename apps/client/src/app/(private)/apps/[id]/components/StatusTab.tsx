import { UpdateAppFormSchema } from '@crm/shared';
import React, { FC } from 'react';
import { Control } from 'react-hook-form';
import { z } from 'zod';

export const StatusTab: FC<{
  control: Control<z.infer<typeof UpdateAppFormSchema>>;
}> = ({ control }) => {
  return (
    <div
      className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
      id="radix-:red:-content-statuses"
      data-state="active"
      data-orientation="horizontal"
      role="tabpanel"
      aria-labelledby="radix-:red:-trigger-statuses"
    >
      <div className="flex w-full">
        <div className="mx-auto">
          <ol
            className="relative mx-auto flex min-h-[600px] w-full max-w-2xl flex-col gap-4 py-8"
            aria-label="Timeline"
          >
            <div className="transform-none opacity-100">
              <li className="relative mb-8 w-full last:mb-0">
                <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-4">
                  <div className="flex flex-col justify-start pt-1">
                    <time className="pr-4 text-right text-sm font-medium tracking-tight text-muted-foreground">
                      18.02.2025 в 22:39
                    </time>
                  </div>

                  <div className="flex flex-col items-center">
                    <div className="relative z-10">
                      <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-destructive text-destructive-foreground ring-8 shadow-sm ring-background">
                        <div className="flex h-5 w-5 items-center justify-center">
                          <svg
                            className="lucide lucide-ban"
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="12" cy="12" r="10"></circle>
                            <path d="m4.9 4.9 14.2 14.2"></path>
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 pl-2">
                    <div className="flex items-center gap-4">
                      <h3 className="leading-none font-semibold tracking-tight text-secondary-foreground">
                        Заблокировано
                      </h3>
                    </div>
                    <p className="max-w-sm text-sm text-muted-foreground">
                      Было: Готово к продаже
                    </p>
                  </div>
                </div>
              </li>
            </div>
          </ol>
        </div>
      </div>
    </div>
  );
};
