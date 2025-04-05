"use client";
import { createAppleAccount, NestHttpException } from "@/lib";
import { useModalStore } from "@/store/modal.store";
import { countries, CreateAppleAccountFormSchema } from "@crm/shared";
import { Dialog, DialogPanel } from "@headlessui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { Fragment, useEffect, useId, useMemo, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";
import { Select } from "../ui/Select";
import toast from "react-hot-toast";

export const CreateAccountModal = function () {
  const emailId = useId();
  const passwordId = useId();
  const geoId = useId();
  const notesId = useId();
  const loginWithAppleId = useId();
  const issuerIdId = useId();
  const keyIdId = useId();
  const privateKeyId = useId();
  const teamIdId = useId();

  const open = useModalStore((s) => s.addAccountOpen);
  const setOpen = useModalStore((s) => s.setOpen);
  const queryClient = useQueryClient();
  const { mutateAsync, reset: resetMutation } = useMutation({
    mutationKey: ["account", "create-account"],
    mutationFn: createAppleAccount,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["account"] });
      queryClient.invalidateQueries({ queryKey: ["create-account"] });
      queryClient.invalidateQueries({ queryKey: ["apps"] });
      queryClient.invalidateQueries({ queryKey: ["apple-accounts-inwork"] });
      queryClient.invalidateQueries({ queryKey: ["apple-accounts-ready"] });

      clearErrors();
      setOpen({ addAccountOpen: false });
      reset();
      resetMutation();
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError("root", { message: error.response?.data?.message });
    },
  });

  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    setValue,
    watch,
    reset,
    formState: { errors, isDirty, isValid },
  } = useForm<z.infer<typeof CreateAppleAccountFormSchema>>({
    resolver: zodResolver(CreateAppleAccountFormSchema),
    mode: "onSubmit",
  });
  const loginWithAppleWatcher = watch("loginWithApple");
  const geoValueWatcher = watch("geo");
  const countriesTransformed = useMemo(
    () =>
      countries.map(({ name }) => ({
        label: name,
        value: name,
      })),
    [countries]
  );

  const onSubmit: SubmitHandler<
    z.infer<typeof CreateAppleAccountFormSchema>
  > = async (formData) => {
    try {
      await mutateAsync(formData);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChangeGeo = (selected: any, actionMeta: any) => {
    setValue("geo", selected.value);
  };

  useEffect(() => {
    if (!loginWithAppleWatcher) {
      clearErrors(["issuerId", "teamId", "privateKey", "keyId"]);
    }
  }, [loginWithAppleWatcher]);

  return (
    <Dialog
      as="div"
      open={open}
      className="fixed z-50"
      onClose={() => setOpen({ addAccountOpen: false })}
    >
      <div className="fixed inset-0 flex w-screen items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
        <DialogPanel className="fixed inset-x-0 bottom-0 z-50 h-full gap-4 space-y-5 border-t bg-background/95 p-6 shadow-lg backdrop-blur transition ease-in-out outline-none">
          <div className="mx-auto flex max-w-2xl flex-col space-y-2 text-center sm:text-left">
            <h2 className="text-lg font-semibold text-foreground">
              Добавить аккаунт
            </h2>
          </div>
          <div className="relative h-full overflow-hidden pb-10">
            <div className="h-full w-full overflow-y-scroll rounded-[inherit]">
              <div data-radix-scroll-area-content="">
                <div className="mx-auto max-w-2xl">
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6 px-2 pb-5"
                  >
                    <div className="">
                      <label
                        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        htmlFor={emailId}
                      >
                        Email
                      </label>
                      <input
                        id={emailId}
                        className="flex mt-2 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="example@gmail.com"
                        {...register("email")}
                      />
                      {errors?.email?.message && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors?.email?.message}
                        </p>
                      )}
                    </div>
                    <div className="">
                      <label
                        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        htmlFor={passwordId}
                      >
                        Пароль
                      </label>
                      <input
                        id={passwordId}
                        className="flex mt-2 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="12345"
                        {...register("password")}
                      />
                      {errors?.password?.message && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors?.password?.message}
                        </p>
                      )}
                    </div>
                    <div className="flex flex-col space-y-2">
                      <label
                        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        htmlFor={geoId}
                      >
                        ГЕО
                      </label>

                      <Select
                        id={geoId}
                        instanceId={geoId}
                        className="mt-2"
                        isSearchable
                        options={countriesTransformed}
                        value={
                          geoValueWatcher
                            ? {
                                value: geoValueWatcher,
                                label: geoValueWatcher,
                              }
                            : undefined
                        }
                        onChange={handleChangeGeo}
                        placeholder="Выберите страну"
                        noOptionsMessage={() => "Страна не найдена"}
                      />
                      {errors?.geo?.message && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors?.geo?.message}
                        </p>
                      )}
                    </div>
                    <div className="">
                      <label
                        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        htmlFor={notesId}
                      >
                        Заметки
                      </label>
                      <textarea
                        id={notesId}
                        className="flex mt-2 min-h-[80px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        {...register("notes")}
                      />
                      {errors?.notes?.message && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors?.notes?.message}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center space-y-2 space-x-2">
                      <label
                        htmlFor={loginWithAppleId}
                        className="flex h-4 w-4 cursor-pointer items-center overflow-hidden rounded-sm border border-[var(--color-primary)!important]"
                      >
                        <input
                          id={loginWithAppleId}
                          type="checkbox"
                          className="peer hidden"
                          {...register("loginWithApple")}
                        />
                        <div className="hidden h-full w-full appearance-none items-center justify-center ring-offset-background transition peer-checked:flex peer-checked:bg-primary peer-checked:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50">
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
                            className="lucide lucide-check"
                          >
                            <path d="M20 6 9 17l-5-5"></path>
                          </svg>
                        </div>
                      </label>

                      <label
                        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        htmlFor={loginWithAppleId}
                      >
                        Авторизироваться в Apple?
                      </label>
                    </div>

                    {loginWithAppleWatcher && (
                      <Fragment>
                        <div className="">
                          <label
                            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            htmlFor={teamIdId}
                          >
                            Team ID
                          </label>
                          <input
                            id={teamIdId}
                            className="flex mt-2 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="FP48P84HHH"
                            required
                            {...register("teamId")}
                          />
                          {/* @ts-ignore */}
                          {errors?.teamId?.message && (
                            <p className="mt-1 text-sm text-red-500">
                              {/* @ts-ignore */}
                              {errors?.teamId?.message}
                            </p>
                          )}
                        </div>

                        <div className="">
                          <label
                            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            htmlFor={issuerIdId}
                          >
                            ISSUER ID
                          </label>
                          <input
                            className="flex mt-2 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="3bc763ab-bf2b-4c16-827b-99784edhgb81"
                            id={issuerIdId}
                            required
                            {...register("issuerId")}
                          />
                          {/* @ts-ignore */}
                          {errors?.issuerId?.message && (
                            <p className="mt-1 text-sm text-red-500">
                              {/* @ts-ignore */}
                              {errors?.issuerId?.message}
                            </p>
                          )}
                        </div>

                        <div className="">
                          <label
                            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            htmlFor={keyIdId}
                          >
                            KEY ID
                          </label>
                          <input
                            id={keyIdId}
                            className="flex mt-2 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="NQTGE874845"
                            required
                            {...register("keyId")}
                          />
                          {/* @ts-ignore */}
                          {errors?.keyId?.message && (
                            <p className="mt-1 text-sm text-red-500">
                              {/* @ts-ignore */}
                              {errors?.keyId?.message}
                            </p>
                          )}
                        </div>

                        <div className="">
                          <label
                            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            htmlFor={privateKeyId}
                          >
                            Private Key
                          </label>

                          <textarea
                            id={privateKeyId}
                            className="flex mt-2 min-h-[80px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            rows={6}
                            placeholder={
                              "-----BEGIN PRIVATE KEY-----\nMIGTA8797...\n-----END PRIVATE KEY-----"
                            }
                            required
                            {...register("privateKey")}
                          />
                          {/* @ts-ignore */}
                          {errors?.privateKey?.message && (
                            <p className="mt-1 text-sm text-red-500">
                              {/* @ts-ignore */}
                              {errors?.privateKey?.message}
                            </p>
                          )}
                        </div>
                      </Fragment>
                    )}
                    {errors?.root?.message && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors?.root?.message}
                      </p>
                    )}

                    <button
                      className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                      type="submit"
                      disabled={!isDirty}
                    >
                      Добавить
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
          <button
            className="absolute top-4 right-4 cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-secondary"
            type="button"
            onClick={() => setOpen({ addAccountOpen: false })}
          >
            <svg
              className="lucide lucide-x h-4 w-4"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18"></path>
              <path d="m6 6 12 12"></path>
            </svg>
            <span className="sr-only">Close</span>
          </button>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export const AddAccountButton = () => {
  const setOpen = useModalStore((s) => s.setOpen);
  return (
    <button
      className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
      type="button"
      aria-haspopup="dialog"
      aria-expanded="false"
      data-state="closed"
      onClick={() => setOpen({ addAccountOpen: true })}
    >
      Добавить аккаунт
    </button>
  );
};
