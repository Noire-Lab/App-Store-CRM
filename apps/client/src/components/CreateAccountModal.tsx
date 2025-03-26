'use client';
import { addAccount, NestHttpException } from '@/lib';
import { useModalStore } from '@/store/modal.store';
import { AddAccountFormSchema } from '@crm/shared';
import { Dialog, DialogPanel } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { useId } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';

export const CreateAccountModal = function () {
  const email = useId();
  const password = useId();
  const geo = useId();
  const notes = useId();
  const loginWithApple = useId();
  const issuerId = useId();
  const keyId = useId();
  const privateKey = useId();

  const open = useModalStore((s) => s.addAccountOpen);
  const setOpen = useModalStore((s) => s.setOpen);
  const queryClient = useQueryClient();
  const { mutateAsync } = useMutation({
    mutationKey: ['account', 'add-account'],
    mutationFn: addAccount,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['account'] });
      queryClient.invalidateQueries({ queryKey: ['add-account'] });
      clearErrors();
      setOpen({ changePasswordOpen: false });
      reset();
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError('root', { message: error.response?.data?.message });
    },
  });

  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors, isDirty, isValid },
    watch,
    reset,
  } = useForm<z.infer<typeof AddAccountFormSchema>>({
    resolver: zodResolver(AddAccountFormSchema),
    mode: 'onBlur',
  });

  const onSubmit: SubmitHandler<z.infer<typeof AddAccountFormSchema>> = async (
    formData,
  ) => {
    try {
      console.log(formData, 'formData add acc');
      // await mutateAsync(formData);
    } catch (error) {
      console.error(error);
    } finally {
    }
  };

  const loginWithAppleWatcher = watch('loginWithApple');

  return (
    <Dialog
      as="div"
      open={open}
      className="fixed z-50"
      onClose={() => setOpen({ addAccountOpen: false })}
    >
      <div className="fixed inset-0 flex w-screen items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
        <DialogPanel className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom fixed inset-x-0 bottom-0 z-50 h-full gap-4 space-y-5 border-t bg-background/95 p-6 shadow-lg backdrop-blur transition ease-in-out outline-none data-[state=closed]:duration-200 data-[state=open]:duration-350">
          <div className="mx-auto flex max-w-2xl flex-col space-y-2 text-center sm:text-left">
            <h2
              className="text-lg font-semibold text-foreground"
              id="radix-:rd:"
            >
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
                    <div className="space-y-2">
                      <label
                        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        htmlFor={email}
                      >
                        Email
                      </label>
                      <input
                        id={email}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="example@gmail.com"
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
                        htmlFor={password}
                      >
                        Пароль
                      </label>
                      <input
                        id={password}
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="12345"
                        {...register('password')}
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
                        htmlFor={geo}
                      >
                        ГЕО
                      </label>
                      <div className="relative max-w-min">
                        <select
                          id={geo}
                          required
                          className="inline-flex h-10 w-[200px] cursor-pointer appearance-none items-center justify-between rounded-md border border-input bg-background px-4 py-2 text-sm font-medium whitespace-nowrap text-muted-foreground ring-offset-background transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                          {...register('geo')}
                          defaultValue=""
                        >
                          <option disabled value="">
                            Выберите страну
                          </option>
                          <option value="Ukraine">Ukraine</option>
                          <option value="USA">USA</option>
                        </select>

                        <svg
                          className="lucide lucide-chevrons-up-down pointer-events-none absolute top-1/2 right-[8px] size-4 shrink-0 -translate-y-1/2 opacity-50"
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
                          <path d="m7 15 5 5 5-5"></path>
                          <path d="m7 9 5-5 5 5"></path>
                        </svg>
                      </div>
                      {errors?.geo?.message && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors?.geo?.message}
                        </p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <label
                        className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        htmlFor={notes}
                      >
                        Заметки
                      </label>
                      <textarea
                        className="flex min-h-[80px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                        id={notes}
                        {...register('notes')}
                      />
                      {errors?.notes?.message && (
                        <p className="mt-1 text-sm text-red-500">
                          {errors?.notes?.message}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center space-y-2 space-x-2">
                      <label
                        htmlFor={loginWithApple}
                        className="flex h-4 w-4 cursor-pointer items-center overflow-hidden rounded-sm border border-[var(--color-primary)!important]"
                      >
                        <input
                          id={loginWithApple}
                          type="checkbox"
                          className="peer hidden"
                          {...register('loginWithApple')}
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
                        htmlFor={loginWithApple}
                      >
                        Авторизироваться в Apple?
                      </label>
                    </div>
                    {loginWithAppleWatcher && (
                      <>
                        <div className="space-y-2">
                          <label
                            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            htmlFor={issuerId}
                          >
                            ISSUER ID
                          </label>
                          <input
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="3bc763ab-bf2b-4c16-827b-99784edhgb81"
                            id={issuerId}
                            required
                            {...register('issuerId')}
                          />
                          {errors?.issuerId?.message && (
                            <p className="mt-1 text-sm text-red-500">
                              {errors?.issuerId?.message}
                            </p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <label
                            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            htmlFor={keyId}
                          >
                            KEY ID
                          </label>
                          <input
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="NQTGE874845"
                            id={keyId}
                            required
                            {...register('keyId')}
                          />
                          {errors?.keyId?.message && (
                            <p className="mt-1 text-sm text-red-500">
                              {errors?.keyId?.message}
                            </p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <label
                            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            htmlFor={privateKey}
                          >
                            Private Key
                          </label>
                          <textarea
                            id={privateKey}
                            className="flex min-h-[80px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                            rows={6}
                            placeholder={
                              '-----BEGIN PRIVATE KEY-----\nMIGTA8797...\n-----END PRIVATE KEY-----'
                            }
                            required
                            {...register('privateKey')}
                          />{' '}
                          {errors?.privateKey?.message && (
                            <p className="mt-1 text-sm text-red-500">
                              {errors?.privateKey?.message}
                            </p>
                          )}
                        </div>
                      </>
                    )}
                    <button
                      className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                      type="submit"
                      disabled={!isDirty || !isValid}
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
