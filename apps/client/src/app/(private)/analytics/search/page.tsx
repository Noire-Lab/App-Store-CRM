'use client';
import { getClicksAnalytics, getCounter } from '@/lib';
import { useClickAnalyticModalStore } from '@/store/current-modal-data.store';
import { useModalStore } from '@/store/modal.store';
import {
  AnalyticsClicksSearchFormSchema,
  DeviceTypeEnum,
  deviceTypeTranslations,
} from '@crm/shared';
import { useQuery } from '@tanstack/react-query';
import clsx from 'clsx';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Prisma } from 'prisma-package';
import { useId, useMemo } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';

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
    searchParams.has('page') && !isNaN(Number(searchParams.get('page')))
      ? Number(searchParams.get('page'))
      : 1;
  const skip = useMemo(() => (page - 1) * 20, [page]);

  const { register, handleSubmit, watch, reset, setValue } = useForm<
    z.infer<typeof AnalyticsClicksSearchFormSchema>
  >({
    // resolver: zodResolver(AnalyticsClicksSearchFormSchema),
    mode: 'onSubmit',
    defaultValues: {},
  });

  const onSubmit: SubmitHandler<
    z.infer<typeof AnalyticsClicksSearchFormSchema>
  > = async (formData) => {
    try {
      refetch();
      toast.success('Фильтры применены!');
    } catch (error) {
      toast.error('Что-то пошло не так!');
    }
  };

  const { data, refetch } = useQuery({
    queryKey: ['clicks'],
    queryFn: () => getClicksAnalytics({ dto: watch(), skip }),
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
  });

  const { data: counterData } = useQuery({
    queryKey: ['clicks-counter'],
    queryFn: () => getCounter(['CLICK']),
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
  });

  const totalPages = Math.ceil((counterData?.result?.CLICK?.count! ?? 0) / 20); // Total pages count
  const maxButtons = 6; // Maximum number of buttons to show
  const startPage = Math.max(page - 2, 1); // Start at least 2 pages before current, but not below 1
  const endPage = Math.min(startPage + maxButtons - 1, totalPages); // End at most `maxButtons` pages, but not beyond total pages
  const totalCount = useMemo(
    () => data?.result?.length,
    [data?.result?.length],
  );
  // If the number of pages is less than 6, adjust the starting point
  const pagesToDisplay = Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i,
  );
  const setObj = useClickAnalyticModalStore((s) => s.setObj);
  const setOpen = useModalStore((s) => s.setOpen);
  console.log(totalPages, page, page === totalPages, 'totalPages');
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
                  {...register('clickId')}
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
                  {...register('ip')}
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
                  {...register('country')}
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
                    {...register('deviceType')}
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
                  {...register('deviceModel')}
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
                  {...register('browser')}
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
                  {...register('os')}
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
                  {...register('provider')}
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
                        'inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
                        typeof watch('appleModerator') === 'undefined' &&
                          'bg-background text-foreground shadow-sm',
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue('appleModerator', undefined);
                      }}
                    >
                      Все
                    </button>
                    <button
                      className={clsx(
                        'inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
                        watch('appleModerator') === true &&
                          'bg-background text-foreground shadow-sm',
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue('appleModerator', true);
                      }}
                    >
                      Да
                    </button>
                    <button
                      className={clsx(
                        'inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
                        watch('appleModerator') === false &&
                          'bg-background text-foreground shadow-sm',
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue('appleModerator', false);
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
                        'inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
                        typeof watch('bot') === 'undefined' &&
                          'bg-background text-foreground shadow-sm',
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue('bot', undefined);
                      }}
                    >
                      Все
                    </button>
                    <button
                      className={clsx(
                        'inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
                        watch('bot') === true &&
                          'bg-background text-foreground shadow-sm',
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue('bot', true);
                      }}
                    >
                      Да
                    </button>
                    <button
                      className={clsx(
                        'inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
                        watch('bot') === false &&
                          'bg-background text-foreground shadow-sm',
                      )}
                      type="button"
                      role="tab"
                      onClick={() => {
                        setValue('bot', false);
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
                    toast.success('Фильтры сброшены!');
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
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="flex flex-col space-y-1.5 p-6">
            <h3 className="text-xl leading-none font-semibold tracking-tight">
              Клики
            </h3>
            <p className="text-sm text-muted-foreground">
              Страница: {page}, Всего кликов: {totalCount ?? 0}
            </p>
          </div>
          <div className="">
            <div className="space-y-2 p-6 pt-0">
              <div className="relative w-full overflow-auto">
                <table className="w-full caption-bottom text-sm">
                  <thead className="[&amp;_tr]:border-b">
                    <tr className="border-b transition-colors hover:bg-muted/50">
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
                        Дата
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
                        IP Адрес
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
                        Приложение
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
                        Страна
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
                        Город
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
                        Тип устройства
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
                        ОС
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
                        Браузер
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
                        Направление
                      </th>
                      <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground [&amp;:has([role=checkbox])]:pr-0">
                        Сообщение
                      </th>
                    </tr>
                  </thead>

                  <tbody className="[&amp;_tr:last-child]:border-0">
                    {data?.result?.map((props) => {
                      const createdAt = new Date(props.createdAt);
                      return (
                        <tr
                          key={props.id}
                          className="border-b transition-colors hover:bg-muted/50"
                        >
                          <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                            <button
                              className="text-blue-500 hover:underline"
                              type="button"
                              onClick={() => {
                                setObj(props);
                                console.log(props, 'setObj');
                                setOpen({ clickInfoOpen: true });
                              }}
                            >
                              {new Intl.DateTimeFormat('ru-RU', {
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit',
                              })
                                .format(createdAt)
                                .replace(' г.', '')}
                            </button>
                          </td>
                          <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                            <div className="flex gap-2">
                              <button className="max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap">
                                <a
                                  target="_blank"
                                  href={`https://check-host.net/ip-info?host=${props?.ip}`}
                                  className={clsx(
                                    'text-blue-500 hover:underline',
                                    props.appleModerator && 'text-red-500',
                                  )}
                                  title={`Провайдер: ${props.provider}`}
                                >
                                  {props.ip}
                                </a>
                              </button>
                              {props.appleModerator && (
                                <button>
                                  <svg
                                    className="lucide lucide-user-cog size-5 text-red-500"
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
                                    <circle cx="18" cy="15" r="3"></circle>
                                    <circle cx="9" cy="7" r="4"></circle>
                                    <path d="M10 15H6a4 4 0 0 0-4 4v2"></path>
                                    <path d="m21.7 16.4-.9-.3"></path>
                                    <path d="m15.2 13.9-.9-.3"></path>
                                    <path d="m16.6 18.7.3-.9"></path>
                                    <path d="m19.1 12.2.3-.9"></path>
                                    <path d="m19.6 18.7-.4-1"></path>
                                    <path d="m16.8 12.3-.4-1"></path>
                                    <path d="m14.3 16.6 1-.4"></path>
                                    <path d="m20.7 13.8 1-.4"></path>
                                  </svg>
                                </button>
                              )}
                            </div>
                          </td>
                          <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                            <div className="flex gap-2">
                              <a
                                className="text-blue-500 hover:underline"
                                href="/analytics/app/cm799sm1z00438g7k3a2jzx8r"
                              >
                                {props.app.name}
                              </a>
                              <Link
                                target="_blank"
                                href={`/apps/${props.appId}`}
                              >
                                <svg
                                  className="lucide lucide-settings size-5 text-muted-foreground hover:text-muted-foreground/50"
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
                                  <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                                  <circle cx="12" cy="12" r="3"></circle>
                                </svg>
                              </Link>
                            </div>
                          </td>
                          <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                            <div className="flex flex-col gap-2">
                              <img
                                className=""
                                alt={props.country + ' icon'}
                                loading="lazy"
                                width="25"
                                height="20"
                                decoding="async"
                                src={props.flag}
                              />
                              {props.country}
                            </div>
                          </td>
                          <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                            {props.city}
                          </td>
                          <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                            {deviceTypeTranslations[
                              props.deviceType as DeviceTypeEnum
                            ] || 'Неизвестное устройство'}
                          </td>
                          <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                            {props.os}
                          </td>
                          <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                            {props.browser}
                          </td>
                          <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                            <button className="max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap">
                              {props.clickFrom}
                            </button>
                          </td>
                          <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                            {props.message}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>

                  {counterData?.result?.CLICK?.count &&
                    counterData?.result?.CLICK?.count !== 0 && (
                      <caption className="mt-4 text-sm text-muted-foreground">
                        {`${totalCount === 0 ? 0 : skip + 1} - ${Math.min(skip + 20, totalCount ?? 0)} из ${totalCount}`}
                      </caption>
                    )}
                </table>
              </div>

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
                        page === 1 && 'pointer-events-none opacity-50',
                      )}
                      aria-label="Go to previous page"
                      href={page === 1 ? '#' : `?page=${page - 1}`}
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
                        className={`inline-flex h-10 w-10 items-center justify-center rounded-md text-sm font-medium whitespace-nowrap ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none ${page === pageNum ? 'bg-secondary' : ''}`}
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
                        page === totalPages && 'pointer-events-none opacity-50',
                        totalPages === 0 && 'pointer-events-none opacity-50',
                      )}
                      aria-label="Go to next page"
                      href={page === totalPages ? '#' : `?page=${page + 1}`}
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
