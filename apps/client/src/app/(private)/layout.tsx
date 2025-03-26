import { Aside } from '@/components/Aside';
import { ChangeNameModal } from '@/components/ChangeNameModal';
import { ChangePasswordModal } from '@/components/ChangePasswordModal';
import { CreateAccountModal } from '@/components/CreateAccountModal';
import { Main } from '@/components/Main';
import { PropsWithChildren } from 'react';
import {
  AddJsonDataModal,
  EditJsonDataModal,
} from './apps/[id]/components/JsonTab';
import { ClickInfoModal } from '@/components/ClickInfoModal';
import { NewUserModal } from '@/components/NewUserModal';
import { PushModal } from '@/components/PushModal';

export default function Layout({ children }: PropsWithChildren) {
  return (
    <div className="group/sidebar-wrapper has-[[data-variant=inset]]:bg-sidebar min-h-svh w-full bg-sidebar-background sm:flex">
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
    </div>
  );
}
