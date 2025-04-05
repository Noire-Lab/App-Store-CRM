"use client";
import { ChangeNameButton } from "@/components/modals/ChangeNameModal";
import { ChangePasswordButton } from "@/components/modals/ChangePasswordModal";
import { NewUserButton } from "@/components/modals/NewUserModal";
import { deleteTelegramLink, getTelegramLink, getUser } from "@/lib";
import { useModalStore } from "@/store/modal.store";
import { rolesTranslations } from "@crm/shared";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import toast from "react-hot-toast";

export default function Page() {
  const setOpen = useModalStore((s) => s.setOpen);
  const queryClient = useQueryClient();
  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: getUser,
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchInterval: 5000
  });

  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ["apps"] });
  }, []);

  const { refetch } = useQuery({
    queryKey: ["telegram-link"],
    queryFn: getTelegramLink,
    enabled: false,
  });

  const { mutateAsync } = useMutation({
    mutationKey: ["telegram-link"],
    mutationFn: deleteTelegramLink,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
    },
  });

  const handleRedirect = async () => {
    try {
      const { data: link } = await refetch();
      if (link) {
        window.open(link, "_blank", "noopener,noreferrer");
      }
    } catch (error) {
      toast.error("Ошибка переадресации Telegram!");
    }
  };

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="space-y-5">
        <div className="mx-auto w-full max-w-4xl rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="p-6">
            <div className="flex items-center gap-2 max-md:grid max-md:justify-center max-md:text-center">
              <span className="relative flex size-12 shrink-0 overflow-hidden rounded-lg max-md:mx-auto">
                <span className="flex h-full w-full items-center justify-center rounded-lg bg-muted">
                  {user?.name?.[0]?.toUpperCase() || ""}
                </span>
              </span>
              <div className="grid">
                <span className="text-lg">{user?.name}</span>
                <span className="text-xs">
                  <span className="font-medium text-orange-500">
                    {user?.role && rolesTranslations[user?.role]}
                  </span>
                </span>
              </div>
              <div className="ms-auto flex gap-2 max-md:grid">
                <ChangeNameButton />
                <ChangePasswordButton />
                <NewUserButton />
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-4xl rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="p-0">
            <div className="grid">
              <div className="flex items-center gap-2 p-6">
                <span className="relative flex size-12 shrink-0 overflow-hidden rounded-lg max-md:hidden">
                  <img
                    className="aspect-square h-full w-full"
                    loading="lazy"
                    src="/images/tg-logo.webp"
                    alt="telegram logo"
                  />
                </span>
                {user?.telegramChatId && (
                  <div className="grid gap-1">
                    <span className="text-base">{user?.telegramUsername}</span>
                    <span className="flex items-center gap-1 text-xs text-green-500">
                      <svg
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-circle-check size-4"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="m9 12 2 2 4-4"></path>
                      </svg>
                      Привязано
                    </span>
                  </div>
                )}
                {!user?.telegramChatId && (
                  <div className="grid">
                    <span className="text-lg">Привязать телеграмм аккаунт</span>
                    <span className="text-xs text-muted-foreground">
                      Получайте статусы приложений в Telegram.
                    </span>
                  </div>
                )}
                {user?.telegramChatId && (
                  <button
                    onClick={async () =>
                      await mutateAsync(user?.telegramChatId!)
                    }
                    className="ms-auto inline-flex h-9 items-center justify-center rounded-md bg-destructive px-3 text-sm font-medium whitespace-nowrap text-destructive-foreground ring-offset-background transition-colors hover:bg-destructive/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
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
                      className="lucide lucide-unlink me-2 size-3.5"
                    >
                      <path d="m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71"></path>
                      <path d="m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71"></path>
                      <line x1="8" x2="8" y1="2" y2="5"></line>
                      <line x1="2" x2="5" y1="8" y2="8"></line>
                      <line x1="16" x2="16" y1="19" y2="22"></line>
                      <line x1="19" x2="22" y1="16" y2="16"></line>
                    </svg>
                    Отвязать
                  </button>
                )}
                {!user?.telegramChatId && (
                  <button
                    onClick={handleRedirect}
                    className="ms-auto inline-flex h-9 items-center justify-center rounded-md bg-green-600 px-3 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-green-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                    type="button"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-link me-2 size-3.5"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                    </svg>
                    Подключить
                  </button>
                )}
              </div>
              <div role="none" className="h-[1px] w-full shrink-0 bg-border" />
              <div className="flex items-center gap-2 p-6">
                <span className="relative flex size-12 shrink-0 overflow-hidden rounded-lg bg-[#24a0de] max-md:hidden">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-users m-auto size-5"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </span>
                <div className="grid">
                  <span className="text-lg">Уведомления в несколько групп</span>
                  <span className="text-xs text-muted-foreground">
                    Делитесь статусами приложений с несколькими группами в
                    Telegram.
                  </span>
                </div>
                <button
                  className="ms-auto inline-flex h-9 items-center justify-center rounded-md bg-green-600 px-3 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-green-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="button"
                  onClick={() => setOpen({ groupChatTelegramOpen: true })}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-link me-2 size-3.5"
                  >
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                  </svg>
                  Подключить
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
