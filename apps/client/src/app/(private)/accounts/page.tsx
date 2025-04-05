"use client";
import { useState } from "react";
import { AccountsApps } from "./components/AccountsApps";
import { AccountsInWork } from "./components/AccountsInWork";
import { AccountsReady } from "./components/AccountsReady";
import clsx from "clsx";

export default function () {
  const [tab, setTab] = useState<"inwork" | "apps" | "ready">("inwork");
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 ">
      <div className="max-lg:hidden grid h-[calc(100svh-112px)] grid-rows-1 grid-cols-[minmax(250px,1fr)_auto_minmax(250px,1fr)_auto_minmax(300px,1fr)_1fr] rounded-lg border overflow-hidden">
        <div className="flex flex-col gap-3">
          <div className="bg-muted p-3 text-center font-medium">
            Аккаунты в работе
          </div>
          <div className="mx-3">
            <AccountsReady />
          </div>
        </div>
        <div role="none" className="h-full w-[1px] shrink-0 bg-border" />

        <div className="flex flex-col gap-3">
          <div className="bg-muted p-3 text-center font-medium">
            Аккаунты в работе
          </div>
          <div className="mx-3">
            <AccountsInWork />
          </div>
        </div>

        <div role="none" className="h-full w-[1px] shrink-0 bg-border" />

        <AccountsApps />
      </div>

      <div
        role="tablist"
        aria-orientation="horizontal"
        className="lg:hidden inline-flex h-9 items-center rounded-lg bg-muted p-1 text-muted-foreground w-full justify-start"
      >
        <div
          dir="ltr"
          className="relative overflow-hidden flex min-w-0 whitespace-nowrap"
          aria-orientation="horizontal"
        >
          <div
            data-radix-scroll-area-viewport=""
            className="h-full w-full rounded-[inherit]"
          >
            <div>
              <button
                type="button"
                role="tab"
                className={clsx(
                  "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                  tab === "ready" && "bg-background text-foreground shadow"
                )}
                onClick={() => setTab("ready")}
              >
                Готовые аккаунты
              </button>
              <button
                type="button"
                role="tab"
                className={clsx(
                  "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                  tab === "inwork" && "bg-background text-foreground shadow"
                )}
                onClick={() => setTab("inwork")}
              >
                В работе
              </button>

              <button
                type="button"
                role="tab"
                className={clsx(
                  "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                  tab === "apps" && "bg-background text-foreground shadow"
                )}
                onClick={() => setTab("apps")}
              >
                Приложения
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:hidden">
        {tab === "ready" && <AccountsReady />}
        {tab === "inwork" && <AccountsInWork />}
        {tab === "apps" && <AccountsApps />}
      </div>
    </div>
  );
}
