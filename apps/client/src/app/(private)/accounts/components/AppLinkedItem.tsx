import Link from "next/link";
import { Prisma } from "prisma-package";
import React, { FC, Fragment } from "react";

export const AppLinkedItem: FC<{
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
}> = ({ app: { linkedToCrm, createdAt: createdDate, id, apiKey, user } }) => {
  const createdAt = new Date(createdDate);
  return (
    <Fragment>
      {!linkedToCrm && (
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
      )}
      {linkedToCrm && (
        <div
          key={id}
          className="flex gap-3 items-center bg-muted/50 p-3 rounded-lg max-3xl:hidden"
        >
          <span className="relative flex shrink-0 overflow-hidden rounded-xl size-14">
            <span className="flex h-full w-full items-center justify-center rounded-xl bg-green-500/25">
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
                className="lucide lucide-link text-green-500 size-4"
              >
                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
              </svg>
            </span>
          </span>

          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start gap-2 w-full text-muted-foreground">
              <div className="space-y-2 flex-1 min-w-0">
                <div className="flex items-center min-w-0">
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
                    className="lucide lucide-key-round w-3.5 h-3.5 me-2 flex-shrink-0"
                  >
                    <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                    <circle
                      cx="16.5"
                      cy="7.5"
                      r=".5"
                      fill="currentColor"
                    ></circle>
                  </svg>
                  <code className="text-sm truncate min-w-0 flex-1">
                    {apiKey}
                  </code>
                </div>
                <div className="flex items-center h-4 gap-2">
                  <div className="flex items-center min-w-0">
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
                      className="lucide lucide-calendar w-3.5 h-3.5 me-2 flex-shrink-0"
                    >
                      <path d="M8 2v4"></path>
                      <path d="M16 2v4"></path>
                      <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                      <path d="M3 10h18"></path>
                    </svg>
                    <code className="text-sm truncate min-w-0">
                      {`${createdAt.getDay()}.${createdAt.getMonth()}.${createdAt.getFullYear()}`}
                    </code>
                  </div>
                  <div
                    data-orientation="vertical"
                    role="none"
                    className="shrink-0 bg-border h-full w-[1px]"
                  ></div>
                  <div className="flex items-center min-w-0">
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
                      className="lucide lucide-user w-3.5 h-3.5 me-2 flex-shrink-0"
                    >
                      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                    <code className="text-sm truncate min-w-0">
                      {user.name}
                    </code>
                  </div>
                </div>
              </div>

              <Link
                target="_blank"
                href={`/apps/${id}?tab=general`}
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-10 w-10 flex-shrink-0"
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
                  className="lucide lucide-external-link size-4"
                >
                  <path d="M15 3h6v6"></path>
                  <path d="M10 14 21 3"></path>
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      )}
    </Fragment>
  );
};
