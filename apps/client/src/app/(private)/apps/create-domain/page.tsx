'use client';
import { appsRoute, createDomain } from '@/lib';
import { CreateDomainFormSchema } from '@crm/shared';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { useId } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { z } from 'zod';

export default function page() {
  const router = useRouter();
  const urlId = useId();

  const queryClient = useQueryClient();
  const { mutateAsync } = useMutation({
    mutationKey: ['domain'],
    mutationFn: createDomain,
    onSuccess: (data) => {
      if (data?.result?.id) {
        queryClient.invalidateQueries({ queryKey: ['domain'] });
        router.push(appsRoute);
      } else {
        setError('root', { message: 'Something Gone Wrong.' });
      }
    },
  });

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isDirty, isValid },
    watch,
  } = useForm<z.infer<typeof CreateDomainFormSchema>>({
    resolver: zodResolver(CreateDomainFormSchema),
    mode: 'onBlur',
  });

  const onSubmit: SubmitHandler<
    z.infer<typeof CreateDomainFormSchema>
  > = async (formData) => {
    try {
      await mutateAsync(formData);
    } catch (error) {
      console.error(error);
      setError('root', { message: 'Something Gone Wrong.' });
    }
  };

  const urlWatcher = watch('url');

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
              disabled={!isDirty || !isValid}
            >
              Создать домен
            </button>
          </div>
        </div>

        <div className="grid h-[calc(100%-85px)]">
          <div className="space-y-5 p-5">
            <div className="grid w-full items-center gap-1.5">
              <label
                htmlFor={urlId}
                className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                Ссылка
              </label>
              <div className="flex w-full items-center space-x-2">
                <input
                  id={urlId}
                  required
                  placeholder="https://mydomain.com"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  // readOnly
                  {...register('url')}
                />
                <button
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-secondary text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(urlWatcher);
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
              {errors?.url?.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors?.url?.message}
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
