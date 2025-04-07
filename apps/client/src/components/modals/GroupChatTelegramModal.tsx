"use client";
import { changePassword, getTelegramGroups, NestHttpException } from "@/lib";
import { useModalStore } from "@/store/modal.store";
import { ChangePasswordFormSchema } from "@crm/shared";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import clsx from "clsx";
import { FC, useId } from "react";
import {
  Control,
  SubmitHandler,
  useController,
  useForm,
} from "react-hook-form";
import { z } from "zod";

export const GroupChatTelegramModal = function () {
  const open = useModalStore((s) => s.groupChatTelegramOpen);
  const setOpen = useModalStore((s) => s.setOpen);
  const queryClient = useQueryClient();

  const {
    control,
    register,
    handleSubmit,
    clearErrors,
    setError,
    reset,
    formState: { errors, isDirty, isValid },
  } = useForm<z.infer<typeof ChangePasswordFormSchema>>({
    resolver: zodResolver(ChangePasswordFormSchema),
  });

  const { mutateAsync } = useMutation({
    mutationKey: ["user"],
    mutationFn: changePassword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user"] });
      queryClient.invalidateQueries({ queryKey: ["change-password"] });
      clearErrors();
      setOpen({ groupChatTelegramOpen: false });
      reset();
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError("root", { message: error.response?.data?.message });
    },
  });

  const onSubmit: SubmitHandler<
    z.infer<typeof ChangePasswordFormSchema>
  > = async (formData) => {
    try {
      await mutateAsync(formData);
    } catch (error) {
      console.error(error);
    } finally {
    }
  };

  const groups = [
    {
      name: "1",
      value: "2",
    },
  ];

  const { data,  } = useQuery({
    queryKey: ["telegram-groups"],
    queryFn: getTelegramGroups,
  });

  return (
    <Dialog
      as="div"
      open={open}
      className="fixed z-50"
      onClose={() => setOpen({ groupChatTelegramOpen: false })}
    >
      <div className="fixed inset-0 flex w-screen items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
        <DialogPanel className="flex min-h-full items-center justify-center p-4 duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0">
          <div
            role="dialog"
            className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] fixed top-[50%] left-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg"
            tabIndex={-1}
          >
            <div className="flex flex-col space-y-1.5 text-center sm:text-left">
              <DialogTitle className="text-lg leading-none font-semibold tracking-tight">
                Группы Telegram
              </DialogTitle>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/*  */}
              {groups.map(({ name, value }) => {
                return <AddGroupItem control={control} />;
              })}

              {/*  */}
              <button
                className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
                type="button"
              >
                + Добавить группу
              </button>
              {/*  */}
              <div className="flex justify-end">
                <button
                  className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="submit"
                  disabled={!isDirty || !isValid}
                >
                  Сохранить группы
                </button>
              </div>
            </form>

            <button
              type="button"
              onClick={() => setOpen({ groupChatTelegramOpen: false })}
              className="absolute top-4 right-4 cursor-pointer rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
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

const AddGroupItem: FC<{
  control: Control<z.infer<any>>;
}> = () => {
  const groupId = useId();
  // const { field } = useController({
  //   control,
  //   name: "apiAnswerType",
  // });

  return (
    <div className="space-y-2 border p-3 rounded-lg mb-2">
      <label
        className="font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-xs"
        htmlFor={groupId}
      >
        ID группы #1
      </label>

      <div className="flex gap-2 mt-1">
        <input
          id={groupId}
          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="-100123456789"
          value=""
          name="telegramGroups.0.value"
        />

        <button
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-4 py-2"
          type="button"
        >
          Тест
        </button>

        <button
          className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-destructive text-destructive-foreground hover:bg-destructive/90 h-10 px-4 py-2"
          type="button"
        >
          Удалить
        </button>
      </div>
    </div>
  );
};

export const CreateJsonDataFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, { message: "Имя должно содержать не менее 2 символов." }),
  content: z.string().trim(),
});
