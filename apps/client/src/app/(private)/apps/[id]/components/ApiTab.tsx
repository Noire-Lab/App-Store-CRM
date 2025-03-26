import { UpdateAppFormSchema } from '@crm/shared';
import clsx from 'clsx';
import { useParams } from 'next/navigation';
import { ApiAnswerType, ApiAnswerTypeAction } from 'prisma-package';
import React, { FC, useEffect, useId, useState } from 'react';
import { Control, useController } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';

export const ApiTab: FC<{
  control: Control<z.infer<typeof UpdateAppFormSchema>>;
}> = ({ control }) => {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const { field: apiAnswerType } = useController({
    control,
    name: 'apiAnswerType',
  });
  const { field: apiAnswerTypeJsonUser } = useController({
    control,
    name: 'apiAnswerTypeJsonUser',
  });
  const { field: apiAnswerTypeJsonModerator } = useController({
    control,
    name: 'apiAnswerTypeJsonModerator',
  });
  const { field: apiAnswerTypeLanding } = useController({
    control,
    name: 'apiAnswerTypeLanding',
  });
  const { field: apiAnswerTypeAction } = useController({
    control,
    name: 'apiAnswerTypeAction',
  });
  const { field: apiAnswerTypeActionText } = useController({
    control,
    name: 'apiAnswerTypeActionText',
  });
  const { field: apiAnswerTypeActionRedirect } = useController({
    control,
    name: 'apiAnswerTypeActionRedirect',
  });

  const apiAnswerTypeLandingId = useId();
  const apiAnswerTypeActionId = useId();
  const apiAnswerTypeId = useId();
  const [isActive, setIsActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();

    setUploadedFileName(file.name);

    reader.onload = (e) => {
      if (e.target?.result) {
        apiAnswerTypeLanding.onChange(e.target.result);
        toast.success('Файл загружен!');
      }
    };

    reader.readAsText(file);
  };

  useEffect(() => {
    if (apiAnswerTypeLanding.value) {
      setUploadedFileName('index.html');
    }
  }, [apiAnswerTypeLanding.value]);

  return (
    <div
      role="tabpanel"
      className="mt-2 space-y-5 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <div className="space-y-3">
        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            htmlFor={apiAnswerTypeId}
          >
            Тип ответа API
          </label>
          <div className="relative mt-2 w-max">
            <select
              id={apiAnswerTypeId}
              role="combobox"
              value={apiAnswerType.value}
              onChange={apiAnswerType.onChange}
              className="relative flex h-10 w-30 cursor-pointer appearance-none items-center justify-between gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 [&amp;>span]:line-clamp-1"
            >
              <option value={ApiAnswerType.json}>JSON</option>
              <option value={ApiAnswerType.landing}>Лендинг</option>
              <option value={ApiAnswerType.action}>Действие</option>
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
        </div>

        {ApiAnswerType.json === apiAnswerType.value && (
          <div className="space-y-3">
            <div dir="ltr" data-orientation="horizontal">
              <div
                role="tablist"
                aria-orientation="horizontal"
                className="inline-flex h-12 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground"
                data-orientation="horizontal"
              >
                <button
                  type="button"
                  role="tab"
                  className={clsx(
                    'inline-flex cursor-pointer items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
                    !isActive && 'bg-background text-foreground shadow-sm',
                  )}
                  onClick={() => setIsActive(false)}
                >
                  По умолчанию
                </button>
                <button
                  type="button"
                  role="tab"
                  className={clsx(
                    'inline-flex cursor-pointer items-center justify-center rounded-sm px-4 py-2 text-sm font-medium whitespace-nowrap ring-offset-background transition-all focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
                    isActive && 'bg-background text-foreground shadow-sm',
                  )}
                  onClick={() => setIsActive(true)}
                >
                  Модератор Apple
                </button>
              </div>

              <div
                role="tabpanel"
                className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                {!isActive && (
                  <div className="space-y-0 rounded-lg border bg-muted/40">
                    <div className="relative overflow-hidden">
                      <textarea
                        value={apiAnswerTypeJsonUser.value}
                        onChange={apiAnswerTypeJsonUser.onChange}
                        className="min-h-[35rem] w-full appearance-none p-5 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                {isActive && (
                  <div className="space-y-0 rounded-lg border bg-muted/40">
                    <div className="relative overflow-hidden">
                      <textarea
                        value={apiAnswerTypeJsonModerator.value}
                        onChange={apiAnswerTypeJsonModerator.onChange}
                        className="min-h-[35rem] w-full appearance-none p-5 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div className="mt-2 text-muted-foreground">
                  Ответ содержит ссылку под ключём{' '}
                  <span className="rounded bg-muted p-1 font-mono text-[#d19a66]">
                    URL
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {ApiAnswerType.landing === apiAnswerType.value && (
          <div className="space-y-3">
            <div
              role="presentation"
              className="relative h-[300px] w-full max-w-[400px] cursor-pointer overflow-hidden rounded-lg border bg-muted/50 transition-colors hover:bg-muted/75"
            >
              <input
                id={apiAnswerTypeLandingId}
                accept="text/html,.html"
                hidden
                type="file"
                onChange={handleFileUpload}
                multiple={false}
              />
              <label
                htmlFor={apiAnswerTypeLandingId}
                className={clsx(
                  'absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-black/50 opacity-100 transition-opacity duration-300',
                )}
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
                  className="lucide lucide-upload mb-2 size-7"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" x2="12" y1="3" y2="15"></line>
                </svg>
                <p className="text-center text-sm text-white">
                  {uploadedFileName
                    ? `Загружен файл: ${uploadedFileName}`
                    : 'Перетащите новый index.html файл или кликните для выбора'}
                </p>
              </label>
            </div>

            <a
              target="_blank"
              href={`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/landings/${id}`}
              className="mt-2 inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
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
                className="lucide lucide-external-link me-2 size-4"
              >
                <path d="M15 3h6v6"></path>
                <path d="M10 14 21 3"></path>
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
              </svg>
              Открыть лендинг
            </a>
          </div>
        )}

        {ApiAnswerType.action === apiAnswerType.value && (
          <div className="space-y-3">
            <div className="space-y-2">
              <label
                className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                htmlFor=":r28:-form-item"
              >
                Действие для не прошедших фильтрацию
              </label>

              <div className="relative mt-2 w-max">
                <select
                  id={apiAnswerTypeActionId}
                  role="combobox"
                  value={apiAnswerTypeAction.value}
                  onChange={apiAnswerTypeAction.onChange}
                  className="relative flex h-10 w-30 cursor-pointer appearance-none items-center justify-between gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 [&amp;>span]:line-clamp-1"
                >
                  <option value={ApiAnswerTypeAction.ERROR404}>
                    Ошибка 404
                  </option>
                  <option value={ApiAnswerTypeAction.NOTHING}>Ничего</option>
                  <option value={ApiAnswerTypeAction.REDIRECT}>Редирект</option>
                  <option value={ApiAnswerTypeAction.TEXT}>Текст</option>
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
            </div>
            {ApiAnswerTypeAction.REDIRECT === apiAnswerTypeAction.value && (
              <div className="space-y-2">
                <label
                  className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  htmlFor=":r2a:-form-item"
                >
                  URL для редиректа
                </label>
                <input
                  className="flex  mt-2 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="https://example.com"
                  value={apiAnswerTypeActionRedirect.value}
                  onChange={apiAnswerTypeActionRedirect.onChange}
                />
              </div>
            )}

            {ApiAnswerTypeAction.TEXT === apiAnswerTypeAction.value && (
              <div className="space-y-2">
                <label className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Текст
                </label>
                <textarea
                  className="flex mt-2 min-h-20 h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  placeholder="Какой текст отдать?"
                  value={apiAnswerTypeActionText.value}
                  onChange={apiAnswerTypeActionText.onChange}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
