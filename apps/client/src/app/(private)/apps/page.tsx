"use client";
import { Select, SelectOption } from "@/components/ui/Select";
import { appsRoute, getApps, getDomains } from "@/lib";
import {
  getAppIconsByStatus,
  getStatusColors,
  isAppFailed,
} from "@/lib/helpers";
import {
  AppsSearchFormSchema,
  getLatestAppStatus,
  sortByZod,
  sortOrderZod,
} from "@crm/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import Link from "next/link";
import { useId, useMemo, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";

export default function Page() {
  const filters = useId();
  const domainId = useId();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { register, handleSubmit, watch, reset, setValue } = useForm<
    z.infer<typeof AppsSearchFormSchema>
  >({
    resolver: zodResolver(AppsSearchFormSchema),
    defaultValues: {
      sortBy: "createdAt",
      sortOrder: "asc",
    },
  });
  const watcher = watch();
  const { data: domainData } = useQuery({
    queryKey: ["domain"],
    queryFn: () => getDomains(),
  });
  const { data: appsData, refetch } = useQuery({
    queryKey: ["apps", "not-linked"],
    queryFn: () => getApps(Object.assign(watcher, { linkedToCrm: false })),
  });

  const onSubmit: SubmitHandler<z.infer<typeof AppsSearchFormSchema>> = async (
    formData
  ) => {
    try {
      await refetch();
    } catch (error) {
      console.error(error);
    } finally {
    }
  };

  const apps = useMemo(() => appsData?.result, [appsData?.result]);
  const domainSelectedValue = useMemo(
    () =>
      watcher.domain
        ? {
            value: watcher.domain,
            label: watcher.domain,
          }
        : undefined,
    [watcher.domain]
  );

  const onClickReset = () => {
    reset();
    setTimeout(async () => {
      await refetch();
    });
  };

  const domainsTransformed: SelectOption[] | undefined = useMemo(
    () =>
      domainData?.result?.map(({ url }) => ({
        label: url,
        value: url,
      })),
    [domainData?.result]
  );
  const sortTransformed: SelectOption[] | undefined = useMemo(
    () => [
      { value: "createdAt=asc", label: "Дата (Сначала старые)" },
      { value: "createdAt=desc", label: "Дата (Сначала новые)" },
      { value: "name=asc", label: "Название (A-Z)" },
      { value: "name=desc", label: "Название (Z-A)" },
    ],
    []
  );

  if (!apps) return null;

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div>
        <div className="space-y-5">
          <div className="flex items-center justify-between rounded-md bg-muted/40 p-5">
            <div>
              <span className="truncate">Приложений: {apps.length ?? 0}</span>
              <div className="mt-1 flex flex-row flex-wrap gap-2 text-sm text-muted-foreground max-sm:hidden">
                {/* <div className="flex items-center gap-1">
                  {[
                    {
                      key: "APP_BLOCKED",
                      color: "text-red-500",
                      label: "Заблокировано",
                    },
                    {
                      key: "APP_PENDING",
                      color: "text-orange-500",
                      label: "Ожидает",
                    },
                    {
                      key: "APP_READY",
                      color: "text-green-500",
                      label: "Готово к продаже",
                    },
                  ].map(({ key, color, label }) => {
                    const count =
                      countersData?.result?.[key as AppStatus]?.count;
                    return count !== 0 && count != null ? (
                      <span key={key} className={color}>
                        {label}: {count}
                      </span>
                    ) : null;
                  })}
                </div> */}
              </div>
            </div>
            <div className="flex gap-2">
              <label htmlFor={filters}>
                <input
                  id={filters}
                  type="checkbox"
                  onClick={(e) => setFiltersOpen((o) => !o)}
                  hidden
                  className="peer"
                />
                <div className="inline-flex h-10 cursor-pointer appearance-none items-center justify-center rounded-md bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors peer-checked:bg-accent peer-checked:text-accent-foreground hover:bg-muted hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50">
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
                    className="lucide lucide-filter h-4 w-4"
                  >
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
                  </svg>
                </div>
              </label>

              <Link href={appsRoute + "/create"}>
                <button className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50">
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
                    className="lucide lucide-plus size-4 md:hidden"
                  >
                    <path d="M5 12h14"></path>
                    <path d="M12 5v14"></path>
                  </svg>
                  <span className="max-md:hidden">Создать приложение</span>
                </button>
              </Link>

              <Link href={appsRoute + "/create-domain"}>
                <button className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50">
                  <span className="">Создать домен</span>
                </button>
              </Link>
            </div>
          </div>

          {filtersOpen && (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid gap-3 md:flex"
              autoComplete="off"
              autoCorrect="off"
            >
              <input
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Поиск по названию приложения"
                type="text"
                {...register("name")}
              />
              <input
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Поиск по пользователю"
                type="text"
                {...register("username")}
              />
              <input
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Поиск по API ключу"
                type="text"
                {...register("apiKey")}
              />

              <div className="relative min-w-40">
                <Select
                  options={domainsTransformed}
                  value={domainSelectedValue}
                  onChange={({ value }: any) => {
                    setValue("domain", value as string);
                  }}
                  placeholder={"Домен"}
                  noOptionsMessage={() => "Домены не найдены"}
                />
                <svg
                  className="lucide lucide-chevrons-up-down pointer-events-none absolute top-1/2 right-[8px] size-4 shrink-0 -translate-y-1/2 opacity-50"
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
                  <path d="m7 15 5 5 5-5"></path>
                  <path d="m7 9 5-5 5 5"></path>
                </svg>
              </div>

              <div className="relative min-w-50">
                <Select
                  isClearable={false}
                  isSearchable={false}
                  options={sortTransformed}
                  value={sortTransformed.find(
                    ({ value }) =>
                      value === `${watcher.sortBy}=${watcher.sortOrder}`
                  )}
                  onChange={({ value }: any) => {
                    const [sortBy, sortOrder] = value.split("=") as [
                      z.infer<typeof sortByZod>,
                      z.infer<typeof sortOrderZod>,
                    ];
                    setValue("sortBy", sortBy);
                    setValue("sortOrder", sortOrder);
                  }}
                />
                <svg
                  className="lucide lucide-chevrons-up-down pointer-events-none absolute top-1/2 right-[8px] size-4 shrink-0 -translate-y-1/2 opacity-50"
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
                  <path d="m7 15 5 5 5-5"></path>
                  <path d="m7 9 5-5 5 5"></path>
                </svg>
              </div>

              <button
                type="submit"
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
              >
                Применить
              </button>
              <button
                type="reset"
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-secondary px-4 py-2 text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                onClick={onClickReset}
              >
                Сбросить фильтры
              </button>
            </form>
          )}

          <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
            {apps &&
              typeof apps.map === "function" &&
              apps.length !== 0 &&
              apps?.map(
                ({
                  id,
                  name,
                  apiKey,
                  user,
                  createdAt,
                  appStatusHistory,
                  icon,
                }) => {
                  const status =
                    getLatestAppStatus(appStatusHistory)?.appStoreState;
                  const { color, bgColor, hoverColor } =
                    getStatusColors(status);
                  const isRemoved = isAppFailed(status);
                  return (
                    <span key={id}>
                      <Link
                        className="h-full"
                        href={appsRoute + `/${id}?tab=general`}
                      >
                        <div className="relative flex h-full items-center gap-4 rounded-md border bg-muted/40 p-4 opacity-75 transition-colors hover:bg-muted/50">
                          <div className="relative">
                            {isRemoved && (
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-ban absolute top-[33%] left-[33%] z-10 text-red-500"
                              >
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="m4.9 4.9 14.2 14.2"></path>
                              </svg>
                            )}
                            {icon && (
                              <span
                                className={clsx(
                                  "relative flex size-[70px] shrink-0 overflow-hidden rounded-xl ",
                                  isRemoved && "opacity-25 grayscale filter"
                                )}
                              >
                                <img
                                  className="aspect-square object-cover h-full w-full"
                                  src={icon}
                                />
                              </span>
                            )}
                            {!icon && (
                              <span className="relative flex shrink-0 overflow-hidden rounded-xl size-[70px]">
                                <span
                                  className={clsx(
                                    "flex h-full w-full items-center justify-center  rounded-xl",
                                    isRemoved && "bg-muted"
                                  )}
                                >
                                  {name[0].toUpperCase()}
                                </span>
                              </span>
                            )}
                          </div>

                          <div className="flex w-full min-w-0 flex-col space-y-2">
                            <span className="flex items-center justify-between">
                              <span
                                className={clsx(
                                  "min-w-0 truncate text-lg font-medium",
                                  color
                                )}
                              >
                                {name}
                              </span>
                              {status && (
                                <button>
                                  <div
                                    className={clsx(
                                      "inline-flex items-center rounded-lg border border-none p-1.5 text-xs font-semibold transition-colors focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none",
                                      hoverColor,
                                      bgColor,
                                      color
                                    )}
                                  >
                                    {getAppIconsByStatus(status)}
                                  </div>
                                </button>
                              )}
                            </span>
                            <div className="space-y-2 text-muted-foreground">
                              <div className="flex min-w-0 items-center">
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
                                  className="lucide lucide-key-round me-2 h-3.5 w-3.5 flex-shrink-0"
                                >
                                  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                                  <circle
                                    cx="16.5"
                                    cy="7.5"
                                    r=".5"
                                    fill="currentColor"
                                  ></circle>
                                </svg>
                                <code className="min-w-0 truncate text-sm">
                                  {apiKey}
                                </code>
                              </div>
                              <div className="flex h-4 items-center gap-2">
                                <div className="flex min-w-0 items-center">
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
                                    className="lucide lucide-calendar me-2 h-3.5 w-3.5 flex-shrink-0"
                                  >
                                    <path d="M8 2v4"></path>
                                    <path d="M16 2v4"></path>
                                    <rect
                                      width="18"
                                      height="18"
                                      x="3"
                                      y="4"
                                      rx="2"
                                    ></rect>
                                    <path d="M3 10h18"></path>
                                  </svg>
                                  <code className="min-w-0 truncate text-sm">
                                    {createdAt &&
                                    !isNaN(new Date(createdAt).getTime())
                                      ? new Intl.DateTimeFormat("en-GB")
                                          .format(new Date(createdAt))
                                          .replace(/\//g, ".")
                                      : "Invalid date"}
                                  </code>
                                </div>
                                <div
                                  data-orientation="vertical"
                                  role="none"
                                  className="h-full w-[1px] shrink-0 bg-border"
                                ></div>
                                <div className="flex min-w-0 items-center">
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
                                    className="lucide lucide-user me-2 h-3.5 w-3.5 flex-shrink-0"
                                  >
                                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                                    <circle cx="12" cy="7" r="4"></circle>
                                  </svg>
                                  <code className="min-w-0 truncate text-sm">
                                    {user?.name}
                                  </code>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </span>
                  );
                }
              )}
          </div>
        </div>
      </div>
    </div>
  );
}
