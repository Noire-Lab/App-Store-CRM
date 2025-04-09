"use client";
import { appsRoute, createApp, generateApiKey } from "@/lib";
import { CreateAppFormSchema } from "@crm/shared";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useEffect, useId } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { z } from "zod";

export default function page() {
  const router = useRouter();
  const nameId = useId();
  const apiKeyId = useId();
  const apiLinkId = useId();
  const notesId = useId();

  const { data: apiKey, refetch } = useQuery({
    queryKey: ["generate-api-key"],
    queryFn: generateApiKey,
    refetchOnMount: true,
    staleTime: 0,
    refetchOnWindowFocus: true,
  });

  const queryClient = useQueryClient();
  const { mutateAsync } = useMutation({
    mutationKey: ["counter", "apps"],
    mutationFn: createApp,
    onSuccess: (data) => {
      if (data?.result?.id) {
        queryClient.invalidateQueries({ queryKey: ["counter"] });
        queryClient.invalidateQueries({ queryKey: ["apps"] });
        queryClient.invalidateQueries({ queryKey: ["apps-not-linked"] });

        router.push(appsRoute + `/${data?.result?.id}?tab=general`);
      } else {
        setError("root", { message: "Something Gone Wrong." });
      }
    },
  });

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors, isDirty, isValid },
    watch,
  } = useForm<z.infer<typeof CreateAppFormSchema>>({
    resolver: zodResolver(CreateAppFormSchema),
    mode: "onBlur",
  });

  useEffect(() => {
    if (apiKey?.result && apiKey.isSuccess) {
      setValue("apiKey", apiKey?.result);
      setValue(
        "apiLink",
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/data?app_key=${apiKey?.result}`
      );

      setValue(
        "apiClickLink",
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/click?app_key=${apiKey?.result}`
      );
    }
  }, [apiKey?.result]);

  const onSubmit: SubmitHandler<z.infer<typeof CreateAppFormSchema>> = async (
    formData
  ) => {
    try {
      await mutateAsync(formData);
    } catch (error) {
      console.error(error);
      setError("root", { message: "Something Gone Wrong." });
    }
  };

  const apiLinkWatcher = watch("apiLink");

  return (
    <div className="flex h-[calc(100%-85px)] flex-1 flex-col gap-4 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="m-auto rounded-lg bg-muted/40 md:w-1/3"
      >
        <div className="flex flex-col border-b p-5 max-sm:space-y-2 sm:flex">
          <div className="flex items-center justify-end">
            <button
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
              type="submit"
              disabled={!isValid}
            >
              Создать приложение
            </button>
          </div>
        </div>

        <div className="grid h-[calc(100%-85px)]">
          <div className="space-y-5 p-5">
            <div className="space-y-2">
              <label
                className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                htmlFor={nameId}
              >
                Имя
              </label>
              <div className="flex w-full items-center space-x-2">
                <input
                  id={nameId}
                  placeholder="Название приложения"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  required
                  {...register("name")}
                />
              </div>
              {errors?.name?.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors?.name?.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label
                className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                htmlFor={apiKeyId}
              >
                API-ключ
              </label>
              <div className="flex w-full items-center space-x-2">
                <input
                  id={apiKeyId}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  disabled
                  required
                  {...register("apiKey")}
                />
                <button
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-secondary text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="button"
                  onClick={() => refetch()}
                >
                  <svg
                    className="lucide lucide-refresh-ccw h-4 w-4"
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
                    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path>
                    <path d="M3 3v5h5"></path>
                    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"></path>
                    <path d="M16 16h5v5"></path>
                  </svg>
                </button>
              </div>
              {errors?.apiKey?.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors?.apiKey?.message}
                </p>
              )}
            </div>
            <div className="grid w-full items-center gap-1.5">
              <label
                htmlFor={apiLinkId}
                className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Ссылка
              </label>
              <div className="flex w-full items-center space-x-2">
                <input
                  id={apiLinkId}
                  required
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  readOnly
                  {...register("apiLink")}
                />
                <button
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-secondary text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(apiLinkWatcher);
                  }}
                >
                  <svg
                    className="lucide lucide-copy h-4 w-4"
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
                    <rect
                      width="14"
                      height="14"
                      x="8"
                      y="8"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
                  </svg>
                </button>
              </div>
              {errors?.apiLink?.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors?.apiLink?.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <label
                className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                htmlFor={notesId}
              >
                Заметки{" "}
                <span className="text-xs text-muted-foreground">
                  (Не обязательно)
                </span>
              </label>
              <textarea
                className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                id={notesId}
                {...register("notes")}
              />
              {errors?.notes?.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors?.notes?.message}
                </p>
              )}
              {errors?.root?.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors?.root?.message}
                </p>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
