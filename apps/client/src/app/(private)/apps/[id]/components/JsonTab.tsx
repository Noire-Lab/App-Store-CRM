'use client';
import {
  createJsonData,
  deleteJsonData,
  getJsonDatas,
  NestHttpException,
  updateJsonData,
} from '@/lib';
import { useJSONDataStore } from '@/store/current-modal-data.store';
import { useModalStore } from '@/store/modal.store';
import {
  CreateJsonDataFormSchema,
  UpdateAppFormSchema,
} from '@crm/shared';
import { Dialog, DialogPanel, DialogTitle } from '@headlessui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import clsx from 'clsx';
import { FC, Fragment, useLayoutEffect, useState } from 'react';
import { Control, SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';
import toast from 'react-hot-toast';
import { JsonData } from 'prisma-package';
import { AxiosError } from 'axios';

export const JsonTab: FC<{
  control: Control<z.infer<typeof UpdateAppFormSchema>>;
}> = ({ control }) => {
  const setOpen = useModalStore((s) => s.setOpen);
  const setObj = useJSONDataStore((s) => s.setObj);

  const { data } = useQuery({
    queryKey: ['jsondata'],
    queryFn: getJsonDatas,
  });

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      console.error('Failed to copy:', e);
    }
  };

  return (
    <Fragment>
      <div
        className="mt-2 space-y-3 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        data-state="active"
        data-orientation="horizontal"
        role="tabpanel"
      >
        <div className="space-y-3">
          <div className="grid space-y-3">
            {data?.result?.map((props) => (
              <span key={props.id}>
                <div className="grid rounded-lg border bg-muted/50 p-5 text-left hover:bg-muted/75">
                  <span
                    onClick={() => {
                      setObj(props);
                      setOpen({ editJsonDataOpen: true });
                    }}
                    className="min-w-0 cursor-pointer truncate font-medium"
                  >
                    {props.title}
                  </span>
                  <span
                    onClick={async () => {
                      await copyToClipboard(
                        `${window.origin}/api/jsondata/${props.id}`,
                      );
                    }}
                    className="min-w-0 cursor-pointer truncate text-muted-foreground"
                  >
                    {`${window.origin}/api/jsondata/${props.id}`}
                  </span>
                </div>
              </span>
            ))}
          </div>
          <button
            className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
            type="button"
            aria-haspopup="dialog"
            onClick={() => setOpen({ addJsonDataOpen: true })}
          >
            Добавить
          </button>
        </div>
      </div>
    </Fragment>
  );
};

export const AddJsonDataModal = function () {
  const open = useModalStore((s) => s.addJsonDataOpen);
  const setOpen = useModalStore((s) => s.setOpen);
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    formState: { errors, isDirty, isValid },
    reset,
  } = useForm<z.infer<typeof CreateJsonDataFormSchema>>({
    resolver: zodResolver(CreateJsonDataFormSchema),
    mode: 'onBlur',
  });

  const { mutateAsync } = useMutation({
    mutationKey: ['add-jsondata'],
    mutationFn: createJsonData,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jsondata'] });
      clearErrors();
      setOpen({ addJsonDataOpen: false });
      reset();
      toast.success('JSON создан!');
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError('root', { message: error.response?.data?.message });
      toast.error(error.response?.data?.message ?? 'Something Gone Wrong.');
    },
  });

  const onSubmit: SubmitHandler<
    z.infer<typeof CreateJsonDataFormSchema>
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
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
      onClose={() => setOpen({ addJsonDataOpen: false })}
    >
      <DialogPanel
        transition
        className="flex min-h-full items-center justify-center p-4 duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
      >
        <div
          role="dialog"
          className="fixed top-[50%] left-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg"
          tabIndex={-1}
        >
          <div className="flex flex-col space-y-1.5 text-center sm:text-left">
            <DialogTitle className="text-lg leading-none font-semibold tracking-tight">
              Добавить JSON
            </DialogTitle>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <input
                id="title"
                autoComplete="off"
                type="text"
                required
                placeholder="Название"
                className={clsx(
                  'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                  errors?.title?.message && 'text-red-500 ring-2 ring-red-500',
                )}
                {...register('title')}
              />
              {errors?.title?.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors?.title?.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <textarea
                autoComplete="off"
                required
                className={clsx(
                  'text-md mt-2 flex h-40 min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                  errors?.content?.message &&
                    'text-red-500 ring-2 ring-red-500',
                )}
                {...register('content')}
              />

              {errors?.content?.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors?.content?.message}
                </p>
              )}
            </div>
            <div className="flex justify-start">
              <button
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                type="submit"
                disabled={!isDirty || !isValid}
              >
                Добавить JSON
              </button>
            </div>
          </form>

          <button
            type="button"
            onClick={() => setOpen({ addJsonDataOpen: false })}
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
    </Dialog>
  );
};

export const EditJsonDataModal = function () {
  const open = useModalStore((s) => s.editJsonDataOpen);
  const setOpen = useModalStore((s) => s.setOpen);
  const queryClient = useQueryClient();
  const obj = useJSONDataStore((s) => s.obj);
  const setObj = useJSONDataStore((s) => s.setObj);

  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    setValue,
    formState: { errors, isDirty, isValid },
    reset,
  } = useForm<z.infer<typeof CreateJsonDataFormSchema>>({
    resolver: zodResolver(CreateJsonDataFormSchema),
    mode: 'onBlur',
    defaultValues: {
      title: obj?.title,
      content: obj?.content,
    },
  });

  const { mutateAsync } = useMutation({
    mutationKey: ['edit-jsondata'],
    mutationFn: updateJsonData,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jsondata'] });
      clearErrors();
      setOpen({ editJsonDataOpen: false });
      reset();
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError('root', { message: error.response?.data?.message });
    },
  });

  const { mutateAsync: remove } = useMutation({
    mutationKey: ['edit-jsondata'],
    mutationFn: deleteJsonData,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jsondata'] });
      clearErrors();
      setOpen({ editJsonDataOpen: false });
      reset();
      toast.success('JSON удален!');
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError('root', { message: error.response?.data?.message });
    },
  });

  useLayoutEffect(() => {
    obj?.title && setValue('title', obj?.title);
    obj?.content && setValue('content', obj?.content);
  }, [obj?.content, obj?.title]);

  const onSubmit: SubmitHandler<
    z.infer<typeof CreateJsonDataFormSchema>
  > = async (formData) => {
    try {
      await mutateAsync({ dto: formData, id: '' });
    } catch (error) {
      console.error(error);
    } finally {
    }
  };

  return (
    <Dialog
      as="div"
      open={open}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
      onClose={() => setOpen({ editJsonDataOpen: false })}
    >
      <DialogPanel
        transition
        className="flex min-h-full items-center justify-center p-4 duration-300 ease-out data-[closed]:transform-[scale(95%)] data-[closed]:opacity-0"
      >
        <div
          role="dialog"
          className="fixed top-[50%] left-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 sm:rounded-lg"
          tabIndex={-1}
        >
          <div className="flex flex-col space-y-1.5 text-center sm:text-left">
            <DialogTitle className="text-lg leading-none font-semibold tracking-tight">
              Редактировать {obj?.title}
            </DialogTitle>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <input
                id="title"
                autoComplete="off"
                type="text"
                required
                placeholder="Название"
                className={clsx(
                  'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                  errors?.title?.message && 'text-red-500 ring-2 ring-red-500',
                )}
                {...register('title')}
              />
              {errors?.title?.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors?.title?.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <textarea
                autoComplete="off"
                required
                className={clsx(
                  'text-md mt-2 flex h-40 min-h-20 w-full rounded-md border border-input bg-background px-3 py-2 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
                  errors?.content?.message &&
                    'text-red-500 ring-2 ring-red-500',
                )}
                {...register('content')}
              />

              {errors?.content?.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors?.content?.message}
                </p>
              )}
            </div>
            <div className="flex justify-between">
              <button
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                type="submit"
                disabled={!isDirty || !isValid}
              >
                Сохранить
              </button>
              <button
                className="inline-flex h-10 cursor-pointer items-center justify-center rounded-md bg-destructive px-4 py-2 text-sm font-medium whitespace-nowrap text-destructive-foreground ring-offset-background transition-colors hover:bg-destructive/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                type="button"
                onClick={() => {
                  obj?.id && remove(obj?.id);
                  setObj(null);
                }}
              >
                Удалить
              </button>
            </div>
          </form>

          <button
            type="button"
            onClick={() => {
              setObj(null);
              setOpen({ editJsonDataOpen: false });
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
    </Dialog>
  );
};
