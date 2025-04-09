import { useClickAnalyticModalStore } from "@/store/current-modal-data.store";
import { useModalStore } from "@/store/modal.store";
import { DeviceTypeEnum, deviceTypeTranslations } from "@crm/shared";
import clsx from "clsx";
import Link from "next/link";
import { Prisma } from "prisma-package";
import React, { FC, useMemo } from "react";

export const ClicksTable: FC<{
  clicks: Prisma.ClickAnalyticGetPayload<{
    include: { app: true };
  }>[];
  totalsComponent?: React.ReactNode;
}> = ({ clicks: data, totalsComponent }) => {
  const setObj = useClickAnalyticModalStore((s) => s.setObj);
  const setOpen = useModalStore((s) => s.setOpen);

  return (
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
          {data?.map((props) => {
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
                      setOpen({ clickInfoOpen: true });
                    }}
                  >
                    {new Intl.DateTimeFormat("ru-RU", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                      .format(createdAt)
                      .replace(" г.", "")}
                  </button>
                </td>
                <td className="p-4 align-middle [&amp;:has([role=checkbox])]:pr-0">
                  <div className="flex gap-2">
                    <button className="max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap">
                      <a
                        target="_blank"
                        href={`https://check-host.net/ip-info?host=${props?.ip}`}
                        className={clsx(
                          "text-blue-500 hover:underline",
                          props.appleModerator && "text-red-500"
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
                    <Link target="_blank" href={`/apps/${props.appId}`}>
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
                      alt={props.country + " icon"}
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
                  {deviceTypeTranslations[props.deviceType as DeviceTypeEnum] ||
                    "Неизвестное устройство"}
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

        {totalsComponent}
      </table>
    </div>
  );
};
