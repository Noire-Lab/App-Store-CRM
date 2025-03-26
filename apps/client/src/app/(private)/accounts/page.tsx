import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

// async function get() {
//   const data = await fetch('http://localhost:5001/api/apps', {
//     cache: 'no-store',
//     headers: {
//       Cookie: (await cookies()).toString(),
//     },
//   });

//   if (data.status === 401) {
//     redirect('/login');
//   }

//   if (!data.ok) {
//     throw new Error('Ошибка загрузки данных');
//   }
//   return data.json();
// }

export default async function Home() {
  // const data = await get();
  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      {/* className="grid h-[calc(100svh-112px)] grid-cols-[1fr,auto,1fr,auto,1fr,1fr] rounded-lg border" */}
      <div className="grid h-[calc(100svh-112px)] grid-rows-1 grid-cols-[1fr_auto_1fr_auto_1fr_1fr] rounded-lg border overflow-hidden">
        <div className="flex flex-col">
          <div className="bg-muted p-3 text-center font-medium">
            Готовые аккаунты
          </div>
          <div
            dir="ltr"
            className="relative max-h-[calc(100svh-161px)] flex-1 overflow-hidden"
          >
            <div className="h-full w-full overflow-x-auto overflow-y-hidden rounded-[inherit]">
              <div className="space-y-3 p-3"></div>
            </div>
          </div>
        </div>
        <div
          data-orientation="vertical"
          role="none"
          className="h-full w-[1px] shrink-0 bg-border"
        ></div>
        <div className="flex flex-col">
          <div className="bg-muted p-3 text-center font-medium">
            Аккаунты в работе
          </div>
          <div className="mx-3 mt-3">
            <input
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Поиск..."
            />
          </div>
          <div className="relative max-h-[calc(100svh-213px)] flex-1 overflow-hidden">
            <div className="h-full w-full overflow-x-auto overflow-y-hidden rounded-[inherit]">
              <div className="space-y-3 p-3">
                <div className="false space-y-3 rounded-lg border-2 bg-muted/50 p-5">
                  <div className="flex justify-between">
                    <div className="grid">
                      <span className="font-medium">Аккаунт 116</span>
                      <div className="flex text-xs text-muted-foreground">
                        <span className="flex gap-2">
                          <img
                            alt="Индия"
                            loading="lazy"
                            width="20"
                            height="16"
                            decoding="async"
                            data-nimg="1"
                            className="rounded text-transparent"
                            src="https://catamphetamine.gitlab.io/country-flag-icons/3x2/IN.svg"
                          />
                          Индия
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
                          className="lucide lucide-dot max-3xl:hidden size-4"
                        >
                          <circle cx="12.1" cy="12.1" r="1"></circle>
                        </svg>
                        <span className="max-3xl:hidden">Приложений: 1</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                        type="button"
                        aria-haspopup="dialog"
                        aria-expanded="false"
                        aria-controls="radix-:r0:"
                        data-state="closed"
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
                          className="lucide lucide-settings size-4"
                        >
                          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                      </button>
                      <button className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-primary text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50">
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
                          className="lucide lucide-arrow-right size-4"
                        >
                          <path d="M5 12h14"></path>
                          <path d="m12 5 7 7-7 7"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <input
                    className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                    readOnly
                    value="mahibudding4@gmail.com"
                  />
                  <div className="flex gap-2">
                    <input
                      className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                      readOnly
                      type="password"
                      value="Aa135790"
                    />
                    <button className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50">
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
                        className="lucide lucide-eye size-4"
                      >
                        <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          data-orientation="vertical"
          role="none"
          className="h-full w-[1px] shrink-0 bg-border"
        ></div>
        <div className="col-span-2 flex flex-col">
          <div className="relative max-h-[calc(100svh-114px)] flex-1 overflow-hidden">
            <div className="h-full w-full overflow-x-auto overflow-y-hidden rounded-[inherit]">
              <div className="max-3xl:grid-cols-1 grid grid-cols-2">
                <div className="flex-1">
                  <div className="sticky top-0 z-50 bg-muted p-3 text-center font-medium">
                    Приложения в AppStore
                  </div>
                  <div className="space-y-3 p-3">
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      aria-expanded="false"
                      aria-controls="radix-:r3:"
                      data-state="closed"
                      className="w-full"
                    >
                      <div className="grid grid-cols-[auto_1fr] gap-3 rounded-lg bg-muted/50 p-3 hover:bg-muted/75">
                        <span className="relative flex size-14 shrink-0 overflow-hidden rounded-xl">
                          <img
                            className="aspect-square h-full w-full"
                            src="https://is1-ssl.mzstatic.com/image/thumb/Purple221/v4/ad/51/f5/ad51f5e8-110d-8951-7758-535069a71af0/AppIcon60x60@2x.png/120x120bb.png"
                          />
                        </span>
                        <div className="grid">
                          <div className="flex min-w-0 justify-between truncate">
                            <span className="flex min-w-0 items-center gap-2 truncate font-medium">
                              <span className="min-w-0 truncate">
                                Chicken Budget
                              </span>
                            </span>
                            <div className="inline-flex items-center rounded-lg border border-none bg-red-500/25 px-2.5 py-0.5 text-xs font-semibold text-red-500 transition-colors hover:bg-red-500/25 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none">
                              Отклонено
                            </div>
                          </div>
                          <span className="flex text-xs text-muted-foreground">
                            <span className="min-w-0 truncate max-md:hidden">
                              com.krishanat.eggs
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
                              className="lucide lucide-dot size-4 text-muted-foreground max-md:hidden"
                            >
                              <circle cx="12.1" cy="12.1" r="1"></circle>
                            </svg>
                            Аккаунт: 116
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
                            <span className="3xl:hidden">Не привязано</span>
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                </div>
                <div className="max-3xl:hidden flex-1">
                  <div className="sticky top-0 z-50 bg-muted p-3 text-center font-medium">
                    Приложения в CRM
                  </div>
                  <div className="space-y-3 p-3 pl-0">
                    <div className="max-3xl:hidden flex gap-2 rounded-lg bg-muted/50 p-3 opacity-50">
                      <span className="relative flex size-14 shrink-0 overflow-hidden rounded-xl">
                        <span className="flex h-full w-full items-center justify-center rounded-xl bg-muted">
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
                            className="lucide lucide-unlink size-4"
                          >
                            <path d="m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"></path>
                            <path d="m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"></path>
                            <line x1="8" x2="8" y1="2" y2="5"></line>
                            <line x1="2" x2="5" y1="8" y2="8"></line>
                            <line x1="16" x2="16" y1="19" y2="22"></line>
                            <line x1="19" x2="22" y1="16" y2="16"></line>
                          </svg>
                        </span>
                      </span>
                      <div className="grid">
                        <span>Не привязано</span>
                        <span className="text-sm">
                          Укажите такое же название приложения
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
