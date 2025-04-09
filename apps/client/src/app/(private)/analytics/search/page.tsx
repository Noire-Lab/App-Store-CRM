"use client";
import { getClicksAnalytics, getCounter } from "@/lib";
import { useClickAnalyticModalStore } from "@/store/current-modal-data.store";
import { useModalStore } from "@/store/modal.store";
import {
  AnalyticsClicksSearchFormSchema,
  DeviceTypeEnum,
  deviceTypeTranslations,
} from "@crm/shared";
import { useQuery } from "@tanstack/react-query";
import clsx from "clsx";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Prisma } from "prisma-package";
import { useId, useMemo } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { ClicksTable } from "../components/ClicksTable";

export default function Page() {
  const clickIdId = useId();
  const countryId = useId();
  const deviceTypeId = useId();
  const deviceModelId = useId();
  const browserId = useId();
  const osId = useId();
  const providerId = useId();
  const appleModeratorId = useId();
  const botId = useId();

  const searchParams = useSearchParams();
  const page =
    searchParams.has("page") && !isNaN(Number(searchParams.get("page")))
      ? Number(searchParams.get("page"))
      : 1;
  const skip = useMemo(() => (page - 1) * 20, [page]);

  const { register, handleSubmit, watch, reset, setValue } = useForm<
    z.infer<typeof AnalyticsClicksSearchFormSchema>
  >({
    // resolver: zodResolver(AnalyticsClicksSearchFormSchema),
    mode: "onSubmit",
    defaultValues: {},
  });

  const onSubmit: SubmitHandler<
    z.infer<typeof AnalyticsClicksSearchFormSchema>
  > = async (formData) => {
    try {
      refetch();
      toast.success("Фильтры применены!");
    } catch (error) {
      toast.error("Что-то пошло не так!");
    }
  };

  const { data, refetch, isLoading } = useQuery({
    queryKey: ["clicks"],
    queryFn: () => getClicksAnalytics({ dto: watch(), skip }),
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
  });

  const { data: counterData } = useQuery({
    queryKey: ["clicks-counter"],
    queryFn: () => getCounter(["CLICK"]),
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
  });

  const totalPages = Math.ceil((counterData?.result?.CLICK?.count! ?? 0) / 20);
  const maxButtons = 6;
  const startPage = Math.max(page - 2, 1);
  const endPage = Math.min(startPage + maxButtons - 1, totalPages);
  const totalCount = useMemo(
    () => data?.result?.length,
    [data?.result?.length]
  );
  const pagesToDisplay = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i
  );
  const setObj = useClickAnalyticModalStore((s) => s.setObj);
  const setOpen = useModalStore((s) => s.setOpen);

  const totalsComponent = useMemo(() => {
    return (
      counterData?.result?.CLICK?.count &&
      counterData?.result?.CLICK?.count !== 0 && (
        <caption className="mt-4 text-sm text-muted-foreground">
          {`${totalCount === 0 ? 0 : skip + 1} - ${Math.min(skip + 20, totalCount ?? 0)} из ${totalCount}`}
        </caption>
      )
    );
  }, [counterData?.result?.CLICK?.count]);

  if (isLoading) return null;

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="grid grid-cols-[196px_6fr] gap-2">
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="flex flex-col space-y-1.5 p-6">
            <h3 className="text-xl leading-none font-semibold tracking-tight">
              Поиск
            </h3>
          </div>
          <div className="p-6 pt-0">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":ruk:-form-item"
                >
                  Номер (id) клика
                </label>
                <input
                  id=":ruk:-form-item"
                  type="number"
                  onWheel={(e) => {
                    //@ts-ignore
                    e.target.blur();
                  }}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="6454"
                  {...register("clickId")}
                />
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":rum:-form-item"
                >
                  IP-адрес
                </label>
                <input
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  id=":rum:-form-item"
                  placeholder="192.168.0.1"
                  {...register("ip")}
                />
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":run:-form-item"
                >
                  Страна (КОД ISO2)
                </label>
                <input
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  id=":run:-form-item"
                  placeholder="US"
                  {...register("country")}
                />
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor={deviceTypeId}
                >
                  Тип устройства
                </label>

                <div className="relative mt-2">
                  <select
                    id={deviceTypeId}
                    role="combobox"
                    defaultValue=""
                    className="relative flex h-10 w-full cursor-pointer appearance-none items-center justify-between gap-2 truncate rounded-md border border-input bg-background px-3 py-2 text-sm text-ellipsis ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1"
                    {...register("deviceType")}
                  >
                    <option value="" disabled>
                      Выберите тип устройства
                    </option>
                    <option value={DeviceTypeEnum.PortableMediaPlayer}>
                      {
                        deviceTypeTranslations[
                          DeviceTypeEnum.PortableMediaPlayer
                        ]
                      }
                    </option>
                    <option value={DeviceTypeEnum.Desktop}>
                      {deviceTypeTranslations[DeviceTypeEnum.Desktop]}
                    </option>
                    <option value={DeviceTypeEnum.Smartphone}>
                      {deviceTypeTranslations[DeviceTypeEnum.Smartphone]}
                    </option>
                    <option value={DeviceTypeEnum.Tablet}>
                      {deviceTypeTranslations[DeviceTypeEnum.Tablet]}
                    </option>
                    <option value={DeviceTypeEnum.Console}>
                      {deviceTypeTranslations[DeviceTypeEnum.Console]}
                    </option>
                    <option value={DeviceTypeEnum.Television}>
                      {deviceTypeTranslations[DeviceTypeEnum.Television]}
                    </option>
                    <option value={DeviceTypeEnum.Wearable}>
                      {deviceTypeTranslations[DeviceTypeEnum.Wearable]}
                    </option>
                    <option value={DeviceTypeEnum.SmartDisplay}>
                      {deviceTypeTranslations[DeviceTypeEnum.SmartDisplay]}
                    </option>
                    <option value={DeviceTypeEnum.Camera}>
                      {deviceTypeTranslations[DeviceTypeEnum.Camera]}
                    </option>
                    <option value={DeviceTypeEnum.Car}>
                      {deviceTypeTranslations[DeviceTypeEnum.Car]}
                    </option>
                    <option value={DeviceTypeEnum.SmartSpeaker}>
                      {deviceTypeTranslations[DeviceTypeEnum.SmartSpeaker]}
                    </option>
                    <option value={DeviceTypeEnum.FeaturePhone}>
                      {deviceTypeTranslations[DeviceTypeEnum.FeaturePhone]}
                    </option>
                    <option value={DeviceTypeEnum.Peripheral}>
                      {deviceTypeTranslations[DeviceTypeEnum.Peripheral]}
                    </option>
                  </select>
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
                    className="lucide lucide-chevrons-up-down pointer-events-none absolute top-1/2 right-[8px] size-4 shrink-0 -translate-y-1/2 opacity-50"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6"></path>
                  </svg>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":ruq:-form-item"
                >
                  Модель устройства
                </label>
                <input
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  id=":ruq:-form-item"
                  placeholder="iPhone"
                  {...register("deviceModel")}
                />
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":rur:-form-item"
                >
                  Браузер
                </label>
                <input
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  id=":rur:-form-item"
                  placeholder="Chrome"
                  {...register("browser")}
                />
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":rus:-form-item"
                >
                  Операционная система
                </label>
                <input
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  id=":rus:-form-item"
                  placeholder="iOS"
                  {...register("os")}
                />
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":rut:-form-item"
                >
                  Провайдер
                </label>
                <input
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  id=":rut:-form-item"
                  placeholder="Apple Inc."
                  {...register("provider")}
                />
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":ruu:-form-item"
                >
                  Модератор Apple
                </label>
                <div className="w-full">
                  <div
                    className="grid h-12 w-full grid-cols-3 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground"
                    role="tablist"
                  >
                    <button
                      className={clsx(
                        "inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
                        typeof watch("appleModerator") === "undefined" &&
                          "bg-background text-foreground shadow-sm"
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue("appleModerator", undefined);
                      }}
                    >
                      Все
                    </button>
                    <button
                      className={clsx(
                        "inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
                        watch("appleModerator") === true &&
                          "bg-background text-foreground shadow-sm"
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue("appleModerator", true);
                      }}
                    >
                      Да
                    </button>
                    <button
                      className={clsx(
                        "inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
                        watch("appleModerator") === false &&
                          "bg-background text-foreground shadow-sm"
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue("appleModerator", false);
                      }}
                    >
                      Нет
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor={botId}
                >
                  Бот
                </label>
                <div id={botId} className="w-full">
                  <div
                    className="grid h-12 w-full grid-cols-3 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground"
                    role="tablist"
                  >
                    <button
                      className={clsx(
                        "inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
                        typeof watch("bot") === "undefined" &&
                          "bg-background text-foreground shadow-sm"
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue("bot", undefined);
                      }}
                    >
                      Все
                    </button>
                    <button
                      className={clsx(
                        "inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
                        watch("bot") === true &&
                          "bg-background text-foreground shadow-sm"
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue("bot", true);
                      }}
                    >
                      Да
                    </button>
                    <button
                      className={clsx(
                        "inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
                        watch("bot") === false &&
                          "bg-background text-foreground shadow-sm"
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue("bot", false);
                      }}
                    >
                      Нет
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid gap-2">
                <button
                  className="inline-flex h-9 cursor-pointer items-center justify-center rounded-md bg-secondary px-3 text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="reset"
                  onClick={() => {
                    reset();
                    refetch();
                    toast.success("Фильтры сброшены!");
                  }}
                >
                  Сбросить
                </button>
                <button
                  className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="submit"
                >
                  Применить
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* TABLE */}
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm ">
          <div className="flex flex-col space-y-1.5 p-6">
            <h3 className="text-xl leading-none font-semibold tracking-tight">
              Клики
            </h3>
            <p className="text-sm text-muted-foreground">
              Страница: {page}, Всего кликов: {totalCount ?? 0}
            </p>
          </div>
          <div className="space-y-2 p-6 pt-0">
            <ClicksTable
              clicks={data?.result!}
              totalsComponent={totalsComponent}
            />

            {Boolean(totalCount) && (
              <nav
                className="mx-auto flex w-full justify-center"
                role="navigation"
                aria-label="pagination"
              >
                <ul className="flex flex-row items-center gap-1">
                  <li>
                    <a
                      className={clsx(
                        `inline-flex h-10 items-center justify-center gap-1 rounded-md px-4 py-2 pl-2.5 text-sm font-medium whitespace-nowrap ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none`,
                        page === 1 && "pointer-events-none opacity-50"
                      )}
                      aria-label="Go to previous page"
                      href={page === 1 ? "#" : `?page=${page - 1}`}
                    >
                      <svg
                        className="lucide lucide-chevron-left h-4 w-4"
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
                        <path d="m15 18-6-6 6-6"></path>
                      </svg>
                      <span className="max-sm:hidden">Назад</span>
                    </a>
                  </li>

                  {pagesToDisplay.map((pageNum) => (
                    <li key={pageNum}>
                      <a
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-md text-sm font-medium whitespace-nowrap ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none ${page === pageNum ? "bg-secondary" : ""}`}
                        href={`?page=${pageNum}`}
                      >
                        {pageNum}
                      </a>
                    </li>
                  ))}

                  <li>
                    <a
                      className={clsx(
                        `inline-flex h-10 items-center justify-center gap-1 rounded-md px-4 py-2 pr-2.5 text-sm font-medium whitespace-nowrap ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none`,
                        page === totalPages && "pointer-events-none opacity-50",
                        totalPages === 0 && "pointer-events-none opacity-50"
                      )}
                      aria-label="Go to next page"
                      href={page === totalPages ? "#" : `?page=${page + 1}`}
                    >
                      <span className="max-sm:hidden">Вперёд</span>
                      <svg
                        className="lucide lucide-chevron-right h-4 w-4"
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
                        <path d="m9 18 6-6-6-6"></path>
                      </svg>
                    </a>
                  </li>
                </ul>
              </nav>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
