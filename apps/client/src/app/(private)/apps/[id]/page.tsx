"use client";
import {
  appsRoute,
  deleteApp,
  getApp,
  getUser,
  NestHttpException,
  updateApp,
  useDeepCompareEffect,
} from "@/lib";
import { getLatestAppStatus, UpdateAppFormSchema } from "@crm/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { RoleAccess } from "prisma-package";
import { useEffect, useId, useLayoutEffect, useMemo } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { AxiosError } from "axios";
import { general, tabsList } from "./helpers";
import { AppTabs } from "./components/AppTabs";
import { GeoTab } from "./components/GeoTab";
import { Chip } from "@/components/ui/Chip";
import {
  getStatusColors,
  isAppFailed,
} from "@/lib/helpers";
import { DotIcon } from "@/assets/svg";

export default function Page() {
  const formId = useId();
  const params = useParams<{ id: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const tab = searchParams.get("tab");
  const pathname = usePathname();
  const id = params.id;
  const queryClient = useQueryClient();

  useLayoutEffect(() => {
    if (!id) {
      router.replace(appsRoute);
      return;
    }
  }, [id]);

  const { data, isSuccess } = useQuery({
    queryKey: ["counter", "apps", id],
    queryFn: () => getApp(id),
  });
  const { data: user } = useQuery({
    queryKey: ["user"],
    queryFn: () => getUser(),
  });

  useEffect(() => {
    if (data?.isError) {
      router.push(appsRoute);
    }
  }, [data?.isError]);

  const app = useMemo(() => data?.result, [data?.result]);

  useLayoutEffect(() => {
    if (!tab) {
      router.replace(`${pathname}?tab=general`);
      return;
    }
  }, [tab, pathname]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isDirty, isValid },
    watch,
    control,
  } = useForm<z.infer<typeof UpdateAppFormSchema>>({
    // resolver: zodResolver(UpdateAppFormSchema),
    defaultValues: {
      apiKey: app?.apiKey ?? "",
      mainLink: app?.mainLink ?? "",
      name: app?.name ?? "",
      apiLink: app?.apiLink ?? "",
      apiClickLink: app?.apiClickLink ?? "",
      notes: app?.notes ?? "",
      appStoreLink: app?.appStoreLink ?? "",
      isAllGeoAllowed: app?.isAllGeoAllowed,
      geo: [],
      geoBlocked: [],
    },
  });

  useDeepCompareEffect(() => {
    if (app) {
      setValue("name", app?.name);
      app?.apiKey && setValue("apiKey", app?.apiKey);
      app?.apiLink && setValue("apiLink", app?.apiLink);
      app?.apiClickLink && setValue("apiClickLink", app?.apiClickLink);
      app?.domain?.url && setValue("domain", app?.domain?.url);
      app?.apiAnswerType && setValue("apiAnswerType", app?.apiAnswerType);
      app?.contactEmail && setValue("contactEmail", app?.contactEmail);
      app?.supportLink && setValue("supportLink", app?.supportLink);
      app?.privacyPolicyLink &&
        setValue("privacyPolicyLink", app?.privacyPolicyLink);

      app?.apiAnswerTypeJsonUser &&
        setValue("apiAnswerTypeJsonUser", app?.apiAnswerTypeJsonUser);
      app?.apiAnswerTypeJsonModerator &&
        setValue("apiAnswerTypeJsonModerator", app?.apiAnswerTypeJsonModerator);
      app?.apiAnswerTypeLanding &&
        setValue("apiAnswerTypeLanding", app?.apiAnswerTypeLanding?.toString());

      app?.apiAnswerTypeAction &&
        setValue("apiAnswerTypeAction", app?.apiAnswerTypeAction);
      app?.apiAnswerTypeActionText &&
        setValue("apiAnswerTypeActionText", app?.apiAnswerTypeActionText);
      app?.apiAnswerTypeActionRedirect &&
        setValue(
          "apiAnswerTypeActionRedirect",
          app?.apiAnswerTypeActionRedirect
        );

      app?.appStoreLink && setValue("appStoreLink", app?.appStoreLink);
      app?.mainLink && setValue("mainLink", app?.mainLink);
      app?.notes && setValue("notes", app?.notes);
      app?.isAllGeoAllowed && setValue("isAllGeoAllowed", app?.isAllGeoAllowed);
      app?.geo && setValue("geo", app?.geo);
      app?.geoBlocked && setValue("geoBlocked", app?.geoBlocked);
    }
  }, [app]);

  const isAllGeoAllowedWatcher = watch("isAllGeoAllowed");
  const Component = useMemo(
    () =>
      tabsList[tab as keyof typeof tabsList]?.component ??
      tabsList[general].component,
    [tab, tabsList]
  );

  const { mutateAsync: deleteAppMutateAsync } = useMutation({
    mutationKey: ["counter", "apps", id],
    mutationFn: () => deleteApp(id),
    onSuccess: (data) => {
      if (data?.result?.id) {
        queryClient.invalidateQueries({ queryKey: ["counter"] });
        queryClient.invalidateQueries({ queryKey: ["apps"] });
        toast.success("Приложение удалено!");
        router.push(appsRoute);
      } else {
        toast.error("Something Gone Wrong.");
      }
    },
    onError: (error: AxiosError<NestHttpException>) => {
      toast.error(error.response?.data?.message ?? "Something Gone Wrong.");
    },
  });

  const canUserDelete =
    user &&
    app &&
    (user?.role === RoleAccess.ADMIN || user?.id === app?.userId);

  const { mutateAsync: updateAppMutateAsync } = useMutation({
    mutationKey: [id],
    mutationFn: updateApp,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: [id] });
      setValue("apiLink", data?.result?.apiLink!);
      toast.success("Изменения сохранены!");
    },
    onError: (error: AxiosError<NestHttpException>) => {
      toast.error(error.response?.data?.message ?? "Something Gone Wrong.");
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof UpdateAppFormSchema>> = async (
    data
  ) => {
    try {
      // console.info(data, "data send");
      await updateAppMutateAsync({ id, dto: data });
    } catch (error) {
      toast.error("Something Gone Wrong.");
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "s") {
        e.preventDefault();
        const formEl = document.getElementById(formId);
        if (formEl && formEl instanceof HTMLFormElement) {
          formEl.requestSubmit();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (!isAllGeoAllowedWatcher) {
      setValue("geoBlocked", []);
    }
  }, [isAllGeoAllowedWatcher]);

  const zeroLengthStatuses = useMemo(
    () => Boolean(app?.appStatusHistory && app?.appStatusHistory.length > 0),
    [app?.appStatusHistory]
  );

  if (!app) return null;
  const status = getLatestAppStatus(app.appStatusHistory)!.appStoreState;
  const { color } = getStatusColors(status);
  const isRemoved = isAppFailed(status);
  const hasIcon = Boolean(app?.icon);
  const { linkedToCrm } = app;

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      {isSuccess && (
        <form
          id={formId}
          onSubmit={handleSubmit(onSubmit)}
          className="relative flex h-full flex-col"
        >
          <div className="false rounded-lg bg-muted/40 md:min-h-[calc(100vh-112px)]">
            <div className="justify-between border-b p-5 max-sm:space-y-3 sm:flex">
              <div className="flex items-center gap-2 space-y-2 sm:w-3/6">
                <div className="relative w-full" id=":r71:-form-item">
                  {linkedToCrm && (
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        {isRemoved && (
                          <svg
                            className="lucide lucide-ban absolute top-[30%] left-[30%] z-10 size-4 text-red-500"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <circle cx="12" cy="12" r="10" />
                            <path d="m4.9 4.9 14.2 14.2" />
                          </svg>
                        )}
                        <span
                          className={`relative flex shrink-0 overflow-hidden rounded-xl ${
                            hasIcon && isRemoved
                              ? "size-10 opacity-25 grayscale"
                              : "size-12"
                          }`}
                        >
                          {hasIcon ? (
                            <img
                              className="aspect-square object-cover h-full w-full"
                              src={app.icon!}
                            />
                          ) : (
                            <span className="flex h-full w-full items-center justify-center bg-muted rounded-xl">
                              {app.name[0].toUpperCase()}
                            </span>
                          )}
                        </span>
                      </div>

                      <div className="grid gap-1">
                        <div className="flex justify-between gap-2">
                          <span className="flex min-w-0 items-center gap-2 truncate font-medium">
                            <span className={color}>{app?.name}</span>
                          </span>
                          <div className="flex items-center">
                            {zeroLengthStatuses && status && (
                              <Chip status={status} />
                            )}
                            <div className="md:hidden">
                              <button>
                                <div className="inline-flex items-center rounded-lg border border-none bg-red-500/25 p-1.5 text-xs font-semibold text-red-500 transition-colors hover:bg-red-500/25 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none">
                                  <svg
                                    className="lucide lucide-ban size-4"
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
                                    <circle cx="12" cy="12" r="10" />
                                    <path d="m4.9 4.9 14.2 14.2" />
                                  </svg>
                                </div>
                              </button>
                            </div>
                          </div>
                        </div>
                        <span className="flex text-xs text-muted-foreground max-md:hidden">
                          {app?.appStoreId && (
                            <>
                              ID: {app.appStoreId}
                              <DotIcon className="lucide lucide-dot text-muted-foreground size-4" />
                            </>
                          )}
                          {app?.appleAccount?.count && (
                            <> Аккаунт: {app.appleAccount.count}</>
                          )}
                          {app?.bundleId && (
                            <>
                              <DotIcon className="lucide lucide-dot text-muted-foreground size-4" />
                              {app.bundleId}
                            </>
                          )}
                        </span>
                      </div>
                    </div>
                  )}
                  {!linkedToCrm && (
                    <input
                      type="text"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                      {...register("name")}
                    />
                  )}
                </div>
              </div>
              <div className="flex h-full justify-between gap-3">
                <Link href={`/analytics/app/${id}`}>
                  <button className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-secondary px-4 py-2 text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50">
                    <span>Аналитика</span>
                  </button>
                </Link>
                <button
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="submit"
                >
                  <span>Сохранить</span>
                  <kbd className="pointer-events-none inline-flex h-5 items-center gap-1 rounded bg-muted/20 px-1.5 font-mono text-xs text-[10px] font-medium opacity-100 select-none max-lg:hidden">
                    <span>CTRL</span> + S
                  </kbd>
                </button>

                {canUserDelete && (
                  <button
                    className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-destructive px-4 py-2 text-sm font-medium whitespace-nowrap text-destructive-foreground ring-offset-background transition-colors hover:bg-destructive/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                    type="button"
                    onClick={async () => await deleteAppMutateAsync()}
                  >
                    <span>Удалить</span>
                  </button>
                )}
              </div>
            </div>
            <div className="grid h-[calc(100%-90px)] grid-cols-1 lg:grid-cols-[50%_auto_50%]">
              <div className="flex h-full flex-col">
                <div
                  className="h-full p-5"
                  dir="ltr"
                  data-orientation="horizontal"
                >
                  <AppTabs />
                  <Component control={control} app={app} />
                </div>
              </div>

              <div
                className="h-full min-h-full w-[1px] shrink-0 bg-border max-lg:hidden"
                data-orientation="vertical"
                role="none"
              ></div>
              <div className="space-y-5 p-5">
                <div className="grid gap-2">
                  <div className="flex flex-col gap-4">
                    <GeoTab control={control} type="geo" />
                    {isAllGeoAllowedWatcher && (
                      <GeoTab control={control} type="geoBlocked" />
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
