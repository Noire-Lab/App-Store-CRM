import { Aside } from "@/app/(private)/aside";
import { ChangeNameModal } from "@/components/modals/ChangeNameModal";
import { ChangePasswordModal } from "@/components/modals/ChangePasswordModal";
import { CreateAccountModal } from "@/components/modals/CreateAccountModal";
import { Main } from "@/app/(private)/main";
import { PropsWithChildren } from "react";
import {
  AddJsonDataModal,
  EditJsonDataModal,
} from "./apps/[id]/components/JsonTab";
import { ClickInfoModal } from "@/components/modals/ClickInfoModal";
import { NewUserModal } from "@/components/modals/NewUserModal";
import { PushModal } from "@/components/modals/PushModal";
import { GroupChatTelegramModal } from "@/components/modals/GroupChatTelegramModal";

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="bg-sidebar-background sm:flex">
      <Aside />
      <Main>{children}</Main>

      <CreateAccountModal />
      <ChangeNameModal />
      <ChangePasswordModal />
      <AddJsonDataModal />
      <EditJsonDataModal />
      <ClickInfoModal />
      <NewUserModal />
      <PushModal />
      <GroupChatTelegramModal />
    </div>
  );
}
