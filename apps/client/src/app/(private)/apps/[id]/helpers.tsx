"use client";
import { AppStatus } from "prisma-package";
import { ApiTab } from "./components/ApiTab";
import { GeneralTab } from "./components/GeneralTab";
import { InstallsTab } from "./components/InstallsTab";
import { JsonTab } from "./components/JsonTab";
import { LinksTab } from "./components/LinksTab";
import { NotesTab } from "./components/NotesTab";
import { ParamsTab } from "./components/ParamsTab";
import { PushTab } from "./components/PushTab";
import { StatusTab } from "./components/StatusTab";
import { getStatusColors } from "@/lib/helpers";
import clsx from "clsx";

export const general = "general";
export const api = "api";
export const links = "links";
export const json = "json";
export const push = "push";
export const s2s = "s2s";
export const notes = "notes";
export const installs = "installs";
export const status = "status";
export const params = "s2s";

export const tabsList = {
  [general]: { name: "Общие", component: GeneralTab },
  [api]: { name: "API", component: ApiTab },
  [links]: { name: "Ссылки", component: LinksTab },
  [json]: { name: "JSON", component: JsonTab },
  [push]: { name: "PUSH", component: PushTab },
  [params]: { name: "Параметры", component: ParamsTab },
  // [s2s]: { name: 'S2S postbacks', component: S2STab },
  [notes]: { name: "Заметки", component: NotesTab },
  [installs]: { name: "Инсталлы", component: InstallsTab },
  [status]: { name: "Статусы", component: StatusTab },
};

export const getStatusCircle = (status: AppStatus) => {
  const statusIconMap: Record<AppStatus, any> = {
    PREPARE_FOR_SUBMISSION: "Подготовка к отправке",
    READY_FOR_REVIEW: "Готово к проверке",
    WAITING_FOR_REVIEW: "Ожидает проверку",
    IN_REVIEW: "В проверке",
    ACCEPTED: "Принято",
    REJECTED: "Отклонено",
    METADATA_REJECTED: "Метаданные отклонены",
    INVALID_BINARY: "Неверный бинарный файл",
    PENDING_DEVELOPER_RELEASE: "Ожидает релиз от разработчика",
    PENDING_APPLE_RELEASE: "Ожидает релиз от Apple",
    WAITING_FOR_EXPORT_COMPLIANCE: "Ожидание проверки на экспорт",
    READY_FOR_SALE: "Готово к продаже",
    DEVELOPER_REMOVED_FROM_SALE: "Снято с продажи разработчиком",
    REPLACED_WITH_NEW_VERSION: "Заменено новой версией",
    NOT_APPLICABLE: (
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
    ),
  };
  const { bgColor } = getStatusColors(status);
  return (
    <div className="flex flex-col items-center">
      <div className="relative z-10">
        <div
          className={clsx(
            bgColor,
            "relative flex h-10 w-10 items-center justify-center rounded-full text-destructive-foreground ring-8 shadow-sm ring-background"
          )}
        >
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
  );
};
