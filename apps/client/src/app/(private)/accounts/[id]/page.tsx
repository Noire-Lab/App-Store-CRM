"use client";
import { Select } from "@/components/ui/Select";
import {
  accountsRoute,
  deleteAppleAccount,
  editAppleAccount,
  getAppleAccount,
  NestHttpException,
} from "@/lib";
import { countries, UpdateAppleAccountFormSchema } from "@crm/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import clsx from "clsx";
import { useParams, useRouter } from "next/navigation";
import { useId, useLayoutEffect, useMemo } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";

export default function () {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;
  const emailId = useId();
  const passwordId = useId();
  const geoId = useId();
  const notesId = useId();
  const issuerIdId = useId();
  const keyIdId = useId();
  const privateKeyId = useId();
  const teamIdId = useId();
  const { data, isSuccess } = useQuery({
    queryKey: ["get-apple-account", id],
    queryFn: () => getAppleAccount(id),
  });
  const appleAccount = useMemo(() => data?.result, [data?.result]);
  const queryClient = useQueryClient();
  const { mutateAsync, reset: resetMutation } = useMutation({
    mutationKey: ["edit-account"],
    mutationFn: editAppleAccount,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["apple-accounts-ready"] });
      queryClient.invalidateQueries({ queryKey: ["apple-accounts-inwork"] });
      queryClient.invalidateQueries({ queryKey: ["get-apple-account", id] });
      queryClient.invalidateQueries({ queryKey: ["apps-not-linked"] });

      toast.success("Аккаунт обновлен!");
      clearErrors();
      reset();
      resetMutation();
      router.push(accountsRoute);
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
  } = useForm<z.infer<typeof UpdateAppleAccountFormSchema>>({
    // resolver: zodResolver(UpdateAppleAccountFormSchema),
    mode: "onBlur",
  });

  useLayoutEffect(() => {
    if (isSuccess) {
      setValue("email", appleAccount?.email!);
      setValue("notes", appleAccount?.notes!);
      setValue("password", appleAccount?.password!);
      setValue("geo", appleAccount?.country!);
      setValue("issuerId", appleAccount?.issuerId!);
      setValue("keyId", appleAccount?.keyId!);
      setValue("teamId", appleAccount?.teamId!);
      setValue("privateKey", appleAccount?.privateKey!);
    }
  }, [isSuccess]);

  const onSubmit: SubmitHandler<
    z.infer<typeof UpdateAppleAccountFormSchema>
  > = async (formData) => {
    try {
      await mutateAsync({ id, dto: formData });
    } catch (error) {
      console.error(error);
    }
  };

  const geoValue = watch("geo");
  const countriesTransformed = useMemo(
    () =>
      countries.map(({ name }) => ({
        label: name,
        value: name,
      })),
    [countries]
  );
  const handleChangeGeo = (selected: any, actionMeta: any) => {
    setValue("geo", selected.value);
  };
  const handleFile = (file: File) => {
    if (!file.name.endsWith(".p8")) {
      setError("privateKey", {
        message: "Please select a .p8 file",
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === "string") {
        const privateKey = result.trim();
        if (!privateKey.startsWith("-----BEGIN PRIVATE KEY-----")) {
          setError("privateKey", {
            message: "Invalid PEM format - expected a PRIVATE KEY",
          });
          return;
        }
        setValue("privateKey", result);
      }
    };

    reader.onerror = () => {
      setError("privateKey", {
        message: "Error reading file",
      });
    };
    reader.readAsText(file);
  };

  const { mutateAsync: removeAsync } = useMutation({
    mutationKey: ["delete-account"],
    mutationFn: deleteAppleAccount,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["apple-accounts-ready"] });
      queryClient.invalidateQueries({ queryKey: ["apple-accounts-inwork"] });

      toast.success("Аккаунт удален!");
      clearErrors();
      reset();
      resetMutation();
      router.push(accountsRoute);
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError("root", { message: error.response?.data?.message });
    },
  });

  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="w-full max-w-4xl mx-auto px-2 space-y-4">
        <div className="flex flex-col gap-2 bg-card border p-3 rounded-md">
          <h1 className="text-lg font-bold">Аккаунт {appleAccount?.count}</h1>
          <h3 className="text-sm text-muted-foreground">
            {appleAccount?.email}
          </h3>
        </div>
        <div className="w-full">
          {/* <div
            role="tablist"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-muted p-1 text-muted-foreground"
          >
            <button
              id="radix-:rnq:-trigger-account"
              type="button"
              role="tab"
              className={clsx(
                "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                true && "bg-background text-foreground shadow"
              )}
            >
              Общее
            </button>
            <button
              type="button"
              role="tab"
              id="radix-:r1h:-trigger-register"
              className={clsx(
                "inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-0.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
                false && "bg-background text-foreground shadow"
              )}
            >
              Регистрация
              <div
                className={clsx(
                  appleAccount?.valid &&
                    "bg-green-500/25 text-green-500 hover:bg-green-500/25",
                  !appleAccount?.valid &&
                    "bg-red-500/25 text-red-500 hover:bg-red-500/25",
                  "inline-flex items-center border text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-none rounded-lg ml-2 p-1"
                )}
              >
                {!appleAccount?.valid && (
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
                    className="lucide lucide-circle-x size-4"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="m15 9-6 6"></path>
                    <path d="m9 9 6 6"></path>
                  </svg>
                )}

                {appleAccount?.valid && (
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-check size-4"
                  >
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                )}
              </div>
            </button>
          </div> */}
          <div
            role="tabpanel"
            id="radix-:r1h:-content-account"
            className="mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pb-5">
              <div className="">
                <label
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor={emailId}
                >
                  Email
                </label>
                <input
                  id={emailId}
                  className="mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor={passwordId}
                >
                  Пароль
                </label>
                <input
                  id={passwordId}
                  className="mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="12345"
                  {...register("password")}
                />
                {errors?.password?.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors?.password?.message}
                  </p>
                )}
              </div>
              <div className=" flex flex-col">
                <label
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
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
                    geoValue
                      ? {
                          value: geoValue,
                          label: geoValue,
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
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor={notesId}
                >
                  Заметки
                </label>
                <textarea
                  id={notesId}
                  className="flex mt-2 min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none"
                  {...register("notes")}
                />
              </div>
              <div className="">
                <label
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor={issuerIdId}
                >
                  ISSUER ID
                </label>
                <input
                  id={issuerIdId}
                  className="flex mt-2 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="3bc763ab-bf2b-4c16-827b-99784edhgb81"
                  required
                  {...register("issuerId")}
                />
                {errors?.issuerId?.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors?.issuerId?.message}
                  </p>
                )}
              </div>
              <div className="">
                <label
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor={keyIdId}
                >
                  KEY ID
                </label>
                <input
                  id={keyIdId}
                  className="flex mt-2 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="NQTGE874845"
                  required
                  {...register("keyId")}
                />
                {errors?.keyId?.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors?.keyId?.message}
                  </p>
                )}
              </div>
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
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor={privateKeyId}
                >
                  Private Key файл (.p8)
                </label>
                <div
                  id={privateKeyId}
                  role="presentation"
                  className={clsx(
                    "border-4 mt-2 border-dashed rounded-lg p-6 cursor-pointer hover:border-blue-500",
                    !!watch("privateKey") && "border-green-500 bg-green-500/10"
                  )}
                  onClick={() =>
                    document.getElementById(`${privateKeyId}-input`)?.click()
                  }
                  onDrop={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const file = e.dataTransfer.files[0];
                    if (file) handleFile(file);
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    e.currentTarget.classList.add("border-blue-500");
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    e.currentTarget.classList.remove("border-blue-500");
                  }}
                >
                  <input
                    id={`${privateKeyId}-input`} // Changed ID to avoid duplicate IDs
                    name="privateKey"
                    className="sr-only"
                    accept=".p8,application/x-pem-file"
                    multiple={false}
                    type="file"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleFile(file);
                    }}
                  />
                  <div className="flex flex-col items-center gap-2 text-center">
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
                      className="lucide lucide-upload size-8 text-muted-foreground"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="17 8 12 3 7 8"></polyline>
                      <line x1="12" x2="12" y1="3" y2="15"></line>
                    </svg>
                    <p className="text-sm text-muted-foreground">
                      {!!watch("privateKey")
                        ? "Файл загружен"
                        : "Перетащите файл сюда или кликните для выбора"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Поддерживаются только файлы .p8
                    </p>
                  </div>
                </div>
                {errors?.privateKey?.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors?.privateKey?.message}
                  </p>
                )}
              </div>
              <div className="flex justify-between">
                <div className="flex gap-2">
                  <button
                    disabled={!isDirty || !isValid}
                    className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                    type="submit"
                  >
                    Сохранить
                  </button>
                </div>
                <button
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-destructive text-destructive-foreground hover:bg-destructive/90 h-10 px-4 py-2"
                  type="button"
                  onClick={() => removeAsync(id)}
                >
                  Удалить
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
