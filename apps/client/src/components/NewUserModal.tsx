'use client';
import { NestHttpException, register as registerUser } from '@/lib';
import { useModalStore } from '@/store/modal.store';
import { RegisterFormSchema, rolesTranslations } from '@crm/shared';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import clsx from 'clsx';
import { RoleAccess } from 'prisma-package';
import { useId } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';

export const NewUserModal = function () {
  const nameId = useId();
  const roleId = useId();
  const emailId = useId();
  const passwordId = useId();
  const emailSuccessId = useId();
  const passwordSuccessId = useId();
  const open = useModalStore((s) => s.newUserOpen);
  const setOpen = useModalStore((s) => s.setOpen);

  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    watch,
    reset,
    formState: { errors, isDirty, isValid },
  } = useForm<z.infer<typeof RegisterFormSchema>>({
    resolver: zodResolver(RegisterFormSchema),
  });

  const { mutateAsync, isSuccess, reset: resetRequest } = useMutation({
    mutationKey: ['add-user'],
    mutationFn: registerUser,
    onSuccess: (data) => {
      toast.success('Пользователь успешно добавлен в систему!');
      clearErrors();
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError('root', { message: error.response?.data?.message });
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof RegisterFormSchema>> = async (
    formData,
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
        setOpen({ newUserOpen: false });
        reset();
        resetRequest();
      }}
    >
      <div className="fixed inset-0 flex w-screen items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
        <DialogPanel className="flex min-h-full items-center justify-center p-4 duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0">
          <div
            role="dialog"
            className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] fixed top-[50%] left-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg"
          >
            <div className="flex flex-col space-y-1.5 text-center sm:text-left">
              <DialogTitle className="text-lg leading-none font-semibold tracking-tight">
                {isSuccess ? 'Успешно добавлен!' : 'Добавить пользователя'}
              </DialogTitle>
            </div>
            {!isSuccess && (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <label
                    className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    htmlFor={nameId}
                  >
                    Имя
                  </label>
                  <input
                    id={nameId}
                    type="text"
                    required
                    className={clsx(
                      'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                      errors?.name?.message &&
                        'text-red-500 ring-2 ring-red-500',
                    )}
                    {...register('name')}
                  />
                  {errors?.name?.message && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors?.name?.message}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label
                    className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    htmlFor={roleId}
                  >
                    Роль
                  </label>
                  <div className="relative mt-2">
                    <select
                      id={roleId}
                      required
                      className={clsx(
                        'relative flex h-10 w-full cursor-pointer appearance-none items-center justify-between gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 [&amp;>span]:line-clamp-1',
                        errors?.role?.message &&
                          'text-red-500 ring-2 ring-red-500',
                      )}
                      {...register('role')}
                    >
                      <option value={RoleAccess.ADMIN}>
                        {rolesTranslations.ADMIN}
                      </option>
                      {/* <option value={RoleAccess.MODERATOR}>{rolesTranslations.MODERATOR}</option> */}
                      <option value={RoleAccess.USER}>
                        {rolesTranslations.USER}
                      </option>
                    </select>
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
                      className="lucide lucide-chevrons-up-down pointer-events-none absolute top-1/2 right-[8px] size-4 shrink-0 -translate-y-1/2 opacity-50"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6"></path>
                    </svg>
                  </div>
                  {errors?.role?.message && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors?.role?.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    htmlFor={emailId}
                  >
                    Почта
                  </label>
                  <input
                    id={emailId}
                    autoComplete="email"
                    type="email"
                    required
                    className={clsx(
                      'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                      errors?.email?.message &&
                        'text-red-500 ring-2 ring-red-500',
                    )}
                    {...register('email')}
                  />
                  {errors?.email?.message && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors?.email?.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label
                    className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    htmlFor={passwordId}
                  >
                    Пароль
                  </label>
                  <input
                    id={passwordId}
                    autoComplete="password"
                    type="password"
                    required
                    className={clsx(
                      'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                      errors?.password?.message &&
                        'text-red-500 ring-2 ring-red-500',
                    )}
                    {...register('password')}
                  />
                  {errors?.password?.message && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors?.password?.message}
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
                    Добавить
                  </button>
                </div>
              </form>
            )}

            {isSuccess && (
              <div className="space-y-4">
                <h2>Скопируйте логин и пароль чтобы передать пользователю!</h2>

                <div className="space-y-2">
                  <label
                    className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    htmlFor={emailSuccessId}
                  >
                    Логин
                  </label>
                  <input
                    id={emailSuccessId}
                    type="email"
                    required
                    readOnly
                    value={watch('email')}
                    className={clsx(
                      'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <label
                    className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    htmlFor={passwordSuccessId}
                  >
                    Пароль
                  </label>
                  <input
                    id={passwordSuccessId}
                    type="text"
                    required
                    readOnly
                    value={watch('password')}
                    className={clsx(
                      'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                    )}
                  />
                </div>

                <div className="flex justify-start">
                  <button
                    className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                    type="button"
                    onClick={() => {
                      navigator.clipboard
                        .writeText(`${watch('email')} ${watch('password')}`)
                        .then(() => {
                          toast.success('Текст скопирован! Можно закрывать окно.');
                        });
                    }}
                  >
                    Копировать
                  </button>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setOpen({ newUserOpen: false });
                reset();
                resetRequest()
              }}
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

export const NewUserButton = () => {
  const setOpen = useModalStore((s) => s.setOpen);
  return (
    <button
      className="inline-flex h-9 cursor-pointer items-center justify-center rounded-md bg-secondary px-3 text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
      type="button"
      aria-haspopup="dialog"
      aria-expanded="false"
      data-state="closed"
      onClick={() => setOpen({ newUserOpen: true })}
    >
      Добавить пользователя
    </button>
  );
};
