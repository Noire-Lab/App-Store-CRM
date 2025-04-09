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
