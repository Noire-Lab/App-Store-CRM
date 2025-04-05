'use client';
import { changeNameUser, getUser, NestHttpException } from '@/lib';
import { useModalStore } from '@/store/modal.store';
import { ChangeNameFormSchema } from '@crm/shared';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import clsx from 'clsx';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';

export const ChangeNameModal = function () {
  const open = useModalStore((s) => s.changeNameOpen);
  const setOpen = useModalStore((s) => s.setOpen);
  const queryClient = useQueryClient();
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: getUser,
  });

  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    reset,
    formState: { errors, isDirty, isValid },
  } = useForm<z.infer<typeof ChangeNameFormSchema>>({
    resolver: zodResolver(ChangeNameFormSchema),
    defaultValues: {
      username: user?.name,
    },
  });

  const { mutateAsync } = useMutation({
    mutationKey: ['user'],
    mutationFn: changeNameUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      clearErrors();
      setOpen({ changeNameOpen: false });
      reset();
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError('root', { message: error.response?.data?.message });
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof ChangeNameFormSchema>> = async (
    formData,
  ) => {
    try {
      await mutateAsync(formData.username);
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
      onClose={() => {
        reset();
        setOpen({ changeNameOpen: false });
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
                Сменить имя пользователя
              </DialogTitle>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="space-y-2">
                <div className="relative">
                  <input
                    id="username"
                    autoComplete="username"
                    required
                    {...register('username')}
                    defaultValue={user?.name}
                    className={clsx(
                      'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                      errors?.username?.message &&
                        'text-red-500 ring-2 ring-red-500',
                    )}
                  />
                  {errors?.username?.message && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors?.username?.message}
                    </p>
                  )}

                  {errors?.root?.message && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors?.root?.message}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex justify-end">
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
              onClick={() => {
                reset();
                setOpen({ changeNameOpen: false });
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
        </DialogPanel>{' '}
      </div>
    </Dialog>
  );
};

export const ChangeNameButton = () => {
  const setOpen = useModalStore((s) => s.setOpen);
  return (
    <button
      className="inline-flex h-9 cursor-pointer items-center justify-center rounded-md bg-secondary px-3 text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
      type="button"
      aria-haspopup="dialog"
      aria-expanded="false"
      data-state="closed"
      onClick={() => setOpen({ changeNameOpen: true })}
    >
      Сменить имя
    </button>
  );
};
