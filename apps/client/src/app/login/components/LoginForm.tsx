'use client';
import { login, NestHttpException } from '@/lib';
import { LoginFormSchema } from '@crm/shared';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import clsx from 'clsx';
import { redirect } from 'next/navigation';
import { useActionState, useId } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';

export const LoginForm = () => {
  const emailId = useId();
  const passwordId = useId();
  const queryClient = useQueryClient();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    clearErrors,
    setError,
    reset,
    formState: { errors, isDirty, isValid },
  } = useForm<z.infer<typeof LoginFormSchema>>({
    resolver: zodResolver(LoginFormSchema),
  });

  const { mutateAsync } = useMutation({
    mutationKey: ['user'],
    mutationFn: login,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
      clearErrors();
      reset();
      router.push('/apps');
    },
    onError: (error: AxiosError<NestHttpException>) => {
      setError('root', { message: error.response?.data?.message });
      toast.error(error.response?.data?.message ?? 'Something Gone Wrong.');
    },
  });

  const onSubmit: SubmitHandler<z.infer<typeof LoginFormSchema>> = async (
    formData,
  ) => {
    try {
      await mutateAsync(formData);
    } catch (error) {}
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-4">
      <div>
        <label
          className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          htmlFor={emailId}
        >
          Логин
        </label>
        <input
          id={emailId}
          className={clsx(
            'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
            !!errors?.email?.message && 'text-red-500 ring-2 ring-red-500',
          )}
          placeholder="Введите ваш логин"
          required
          {...register('email')}
        />
        {errors?.email?.message && (
          <p className="mt-1 text-sm text-red-500">{errors?.email?.message}</p>
        )}
      </div>

      <div>
        <label
          className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          htmlFor={passwordId}
        >
          Пароль
        </label>
        <input
          id={passwordId}
          type="password"
          className={clsx(
            'mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus:text-foreground focus:ring-blue-500 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50',
            !!errors?.password?.message && 'text-red-500 ring-2 ring-red-500',
          )}
          placeholder="Введите ваш пароль"
          required
          {...register('password')}
        />
        {errors?.password?.message && (
          <p className="mt-1 text-sm text-red-500">
            {errors?.password?.message}
          </p>
        )}
        {errors?.root?.message && (
          <p className="mt-1 text-sm text-red-500">{errors?.root?.message}</p>
        )}
      </div>
      <div className="grid gap-3">
        <button
          className="inline-flex h-11 w-full items-center justify-center rounded-md bg-primary px-8 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
          type="submit"
          disabled={!isDirty || !isValid}
        >
          Вход
        </button>
      </div>
    </form>
  );
};
