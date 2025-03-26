'use client';
import { changePassword, NestHttpException } from '@/lib';
import { useModalStore } from '@/store/modal.store';
import { ChangePasswordFormSchema } from '@crm/shared';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import clsx from 'clsx';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';

export const ChangePasswordModal = function () {
  const open = useModalStore((s) => s.changePasswordOpen);
  const setOpen = useModalStore((s) => s.setOpen);
  const queryClient = useQueryClient();

  const {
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
    mutationKey: ['user'],
    mutationFn: changePassword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      queryClient.invalidateQueries({ queryKey: ['change-password'] });
      clearErrors();
      setOpen({ changePasswordOpen: false });
      reset();
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError('root', { message: error.response?.data?.message });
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

  return (
    <Dialog
      as="div"
      open={open}
      className="fixed z-50"
      onClose={() => setOpen({ changePasswordOpen: false })}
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
                Сменить пароль
              </DialogTitle>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor="password"
                >
                  Старый пароль
                </label>
                <input
                  id="password"
                  autoComplete="password"
                  type="password"
                  required
                  {...register('oldPassword')}
                  className={clsx(
                    'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                    errors?.oldPassword?.message &&
                      'text-red-500 ring-2 ring-red-500',
                  )}
                />
                {errors?.oldPassword?.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors?.oldPassword?.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor="newPassword"
                >
                  Новый пароль
                </label>
                <input
                  id="newPassword"
                  autoComplete="new-password"
                  type="password"
                  required
                  {...register('newPassword')}
                  className={clsx(
                    'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                    errors?.newPassword?.message &&
                      'text-red-500 ring-2 ring-red-500',
                  )}
                />
                {errors?.newPassword?.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors?.newPassword?.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor="confirmPassword"
                >
                  Подтвердите новый пароль
                </label>
                <input
                  id="confirmPassword"
                  autoComplete="new-password"
                  type="password"
                  required
                  {...register('confirmPassword')}
                  className={clsx(
                    'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                    errors?.confirmPassword?.message &&
                      'text-red-500 ring-2 ring-red-500',
                  )}
                />
                {errors?.confirmPassword?.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors?.confirmPassword?.message}
                  </p>
                )}

                {errors?.root?.message && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors?.root?.message}
                  </p>
                )}
              </div>
              <div className="flex justify-start">
                <button
                  className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="submit"
                  disabled={!isDirty || !isValid}
                >
                  Сохранить
                </button>
              </div>
            </form>

            <button
              type="button"
              onClick={() => setOpen({ changePasswordOpen: false })}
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

export const ChangePasswordButton = () => {
  const setOpen = useModalStore((s) => s.setOpen);
  return (
    <button
      className="inline-flex h-9 cursor-pointer items-center justify-center rounded-md bg-secondary px-3 text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
      type="button"
      aria-haspopup="dialog"
      aria-expanded="false"
      data-state="closed"
      onClick={() => setOpen({ changePasswordOpen: true })}
    >
      Сменить пароль
    </button>
  );
};
