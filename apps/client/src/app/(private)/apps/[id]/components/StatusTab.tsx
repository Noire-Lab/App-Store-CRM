import { FC } from "react";
import { TabProps } from "./components.types";
import { getStatusText } from "@crm/shared";
import { getAppIconsByStatus, getStatusColors } from "@/lib/helpers";
import clsx from "clsx";

export const StatusTab: FC<TabProps> = ({ app: { appStatusHistory } }) => {
  return (
    <div
      className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
      role="tabpanel"
    >
      <div className="flex w-full">
        <div className="mx-auto">
          <ol
            className="relative mx-auto flex min-h-[600px] w-full max-w-2xl flex-col gap-4 py-8"
            aria-label="Timeline"
          >
            {appStatusHistory.map(
              ({ appStoreState, createdDate }, index, array) => {
                const title = getStatusText(appStoreState);
                const nextStatus = () => {
                  if (!array?.length || index + 1 >= array.length) return null; 
                  return array[index + 1];
                };
                const prevTitle = getStatusText(nextStatus()?.appStoreState!);
                const formattedDate = new Intl.DateTimeFormat("ru-RU", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  hour12: false,
                })
                  .format(new Date(createdDate))
                  .replace(", ", " в ");

                const { bgColor } = getStatusColors(appStoreState);

                return (
                  <div key={index} className="transform-none opacity-100">
                    <li className="relative mb-8 w-full last:mb-0">
                      <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-4">
                        <div className="flex flex-col h-full mt-2">
                          <time className="pr-4 text-right text-sm font-medium tracking-tight text-muted-foreground">
                            {formattedDate}
                          </time>
                        </div>

                        <div className="flex flex-col items-center">
                          <div className="relative z-10">
                            <div
                              className={clsx(
                                bgColor,
                                "relative flex h-10 w-10 items-center justify-center rounded-full text-destructive-foreground ring-8 shadow-sm ring-background"
                              )}
                            >
                              <div className="flex h-5 w-5 items-center justify-center">
                                {getAppIconsByStatus(appStoreState)}
                              </div>
                            </div>
                          </div>
                          {Boolean(array[index + 1]) && (
                            <div className="h-16 w-0.5 bg-border mt-2"></div>
                          )}
                        </div>

                        <div className="flex flex-col gap-2 pl-2 h-full justify-start">
                          <div className="">
                            <h3 className="leading-none font-semibold tracking-tight text-secondary-foreground">
                              {title}
                            </h3>
                          </div>
                          {prevTitle && (
                            <p className="max-w-sm text-sm text-muted-foreground">
                              Было: {prevTitle}
                            </p>
                          )}
                        </div>
                      </div>
                    </li>
                  </div>
                );
              }
            )}
          </ol>
        </div>
      </div>
    </div>
  );
};
