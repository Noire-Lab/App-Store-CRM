"use client";
import {
  getApp,
  getAppleAccount,
  NestHttpException,
  pushNotifications,
  register as registerUser,
} from "@/lib";
import { useModalStore } from "@/store/modal.store";
import {
  PushFormSchema,
  RegisterFormSchema,
  rolesTranslations,
} from "@crm/shared";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { AxiosError } from "axios";
import clsx from "clsx";
import { da } from "date-fns/locale";
import Link from "next/link";
import { useParams } from "next/navigation";
import { RoleAccess } from "prisma-package";
import { useId, useLayoutEffect, useMemo } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";

export const PushModal = function () {
  const open = useModalStore((s) => s.pushOpen);
  const setOpen = useModalStore((s) => s.setOpen);

  const params = useParams<{ id: string }>();
  const id = params.id;
  const issuerIdId = useId();
  const keyIdId = useId();
  const privateKeyId = useId();
  const teamIdId = useId();
  const { data, isSuccess } = useQuery({
    queryKey: ["apps", id],
    queryFn: () => getApp(id),
  });

  const { mutateAsync } = useMutation({
    mutationKey: ["push", id],
    mutationFn: pushNotifications,
  });

  const appleAccount = useMemo(
    () => data?.result?.appleAccount,
    [data?.result?.appleAccount]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { isValid },
  } = useForm<z.infer<typeof PushFormSchema>>({
    resolver: zodResolver(PushFormSchema),
  });

  useLayoutEffect(() => {
    if (isSuccess) {
      reset({
        keyId: appleAccount?.keyId!,
        teamId: appleAccount?.teamId!,
        privateKey: appleAccount?.privateKey!,
        bundleId: data?.result?.bundleId!,
      });
    }
  }, [
    appleAccount?.keyId,
    appleAccount?.teamId,
    appleAccount?.privateKey,
    data?.result?.bundleId!,
    isSuccess,
    reset,
  ]);

  const onSubmit: SubmitHandler<z.infer<typeof PushFormSchema>> = async (
    formData
  ) => {
    try {
      await mutateAsync(formData);
    } catch (error) {
    } finally {
    }
  };

  return (
    <Dialog
      as="div"
      open={open}
      className="fixed z-50"
      onClose={() => {
        setOpen({ pushOpen: false });
        reset();
      }}
    >
      <div className="fixed inset-0 flex w-screen items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
        <DialogPanel className="flex min-h-full items-center justify-center p-4 duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0">
          <div
            role="dialog"
            className="fixed top-[50%] left-[50%] z-50 grid w-full max-w-2xl translate-x-[-50%] translate-y-[-50%] border bg-background p-6 shadow-lg duration-200 sm:rounded-lg"
          >
            <div className="flex flex-col space-y-1.5 text-center sm:text-left">
              <DialogTitle className="text-lg leading-none font-semibold tracking-tight">
                Подключить PUSH-уведомления
              </DialogTitle>
            </div>

            <p
              id="radix-:r3u:"
              className="mt-1.5 text-sm text-muted-foreground"
            >
              Введите данные от{" "}
              <Link
                target="_blank"
                className="text-blue-500 hover:underline"
                href="https://developer.apple.com/"
              >
                Apple Developer
              </Link>
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":r3v:-form-item"
                >
                  Ключ p8
                </label>
                <textarea
                  id=":r3v:-form-item"
                  className="mt-2 flex min-h-[80px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  rows={6}
                  //                   placeholder="-----BEGIN PRIVATE KEY-----

                  // -----END PRIVATE KEY-----"
                  placeholder={
                    "-----BEGIN PRIVATE KEY-----\nMIGTA879789789uGSM49AgEGCCqGSM49AwEHBHkwdwIBAQQgbkWrEHL0bW5vb2rf\nCBGk72oqEijYBAGHEhSoVE+0la6gCgYIKoZIzj0DAQehRANCAAuthgj4yhgfhevE\n+rhhXgjzDc0xjghjghj64jhdgbwfdsfwehgtrjtyVLPohvcx235jhj7bYl7iyl6X\n6DrqGacl\n-----END PRIVATE KEY-----"
                  }
                  {...register("privateKey")}
                />
                <p
                  id=":r3v:-form-item-description"
                  className="text-sm text-muted-foreground"
                >
                  Certificates, Identifiers &amp; Profiles → Keys
                </p>
              </div>
              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":r40:-form-item"
                >
                  ID ключа
                </label>
                <input
                  className="mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="G43FJS1B"
                  id=":r40:-form-item"
                  {...register("keyId")}
                />
              </div>
              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":r41:-form-item"
                >
                  ID команды
                </label>
                <input
                  className="mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="G43FJS1B"
                  id=":r41:-form-item"
                  {...register("teamId")}
                />
              </div>
              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":r42:-form-item"
                >
                  Bundle ID
                </label>
                <input
                  className="mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="com.example.xyz"
                  id=":r42:-form-item"
                  {...register("bundleId")}
                />
              </div>
              <button
                disabled={!isValid}
                className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                type="submit"
              >
                Подключить
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                setOpen({ pushOpen: false });
                reset();
              }}
              className="absolute top-4 right-4 cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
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
                className="lucide lucide-x h-4 w-4"
              >
                <path d="M18 6 6 18"></path>
                <path d="m6 6 12 12"></path>
              </svg>
              <span className="sr-only">Close</span>
            </button>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export const PushButton = () => {
  const setOpen = useModalStore((s) => s.setOpen);
  return (
    <button
      className="mx-auto inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
      type="button"
      onClick={() => setOpen({ pushOpen: true })}
    >
      Подключить PUSH-уведомления
    </button>
  );
};
