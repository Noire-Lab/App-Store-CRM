import { Select, SelectOption } from '@/components/ui/Select';
import { getDomains } from '@/lib';
import { UpdateAppFormSchema } from '@crm/shared';
import { useQuery } from '@tanstack/react-query';
import React, { FC, Fragment, memo, useMemo } from 'react';
import { Control, useController } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';

export const GeneralTab: FC<{
  control: Control<z.infer<typeof UpdateAppFormSchema>>;
}> = memo(({ control }) => {
  const { field: mainLinkField } = useController({
    control,
    name: 'mainLink',
  });

  const { field: apiKeyField } = useController({
    control,
    name: 'apiKey',
  });

  const { field: apiLinkField } = useController({
    control,
    name: 'apiLink',
  });

  const { field: apiClickLinkField } = useController({
    control,
    name: 'apiClickLink',
  });

  const { field: appStoreLinkField } = useController({
    control,
    name: 'appStoreLink',
  });

  const { field: domainField } = useController({
    control,
    name: 'domain',
  });

  const { data: domainData } = useQuery({
    queryKey: ['domain'],
    queryFn: getDomains,
  });

  const domainsTransformed: SelectOption[] | undefined = useMemo(
    () =>
      domainData?.result?.map(({ url }) => ({
        label: url,
        value: url,
      })),
    [domainData?.result],
  );

  const domainSelectedValue = useMemo(
    () =>
      domainField.value
        ? {
            value: domainField.value,
            label: domainField.value,
          }
        : undefined,
    [domainField?.value],
  );

  return (
    <Fragment>
      <div
        className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        data-orientation="horizontal"
        role="tabpanel"
      >
        <div className="space-y-5">
          <div className="space-y-2">
            <label
              className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              htmlFor=":r7d:-form-item"
            >
              Основная ссылка
            </label>
            <input
              className="mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              id=":r7d:-form-item"
              placeholder="https://example.com/"
              value={mainLinkField.value}
              onChange={mainLinkField.onChange}
            />
          </div>
          <div className="space-y-2">
            <label
              className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              htmlFor=":r7e:-form-item"
            >
              API-ключ
            </label>
            <div
              className="mt-2 flex items-center gap-2"
              id=":r7e:-form-item"
              aria-describedby=":r7e:-form-item-description"
              aria-invalid="false"
            >
              <input
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                disabled
                {...apiKeyField}
              />
            </div>
          </div>
          <div className="grid w-full items-center space-y-3">
            <label className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              Ссылка на API
            </label>
            <div className="relative flex w-full gap-1 space-y-2 max-sm:grid">
              <div className="relative min-w-40">
                <Select
                  isClearable={false}
                  options={domainsTransformed}
                  value={domainSelectedValue}
                  onChange={({ value }: any) => {
                    domainField.onChange(value as string);
                  }}
                  placeholder={'Домен'}
                  noOptionsMessage={() => 'Домены не найдены'}
                />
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

              <div className="flex w-full gap-2">
                <input
                  className="flex h-10 w-full flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  readOnly
                  disabled
                  {...apiLinkField}
                />
                <button
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-secondary text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="button"
                  onClick={() => {
                    navigator.clipboard
                      .writeText(apiLinkField.value)
                      .then(() => {
                        toast.success('Текст скопирован!'); 
                      });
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
            </div>
          </div>

          <div className="grid w-full items-center space-y-3">
            <label className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
              Ссылка для клика пользователя
            </label>
            <div className="relative flex w-full gap-1 space-y-2 max-sm:grid">
              <div className="flex w-full gap-2">
                <input
                  className="flex h-10 w-full flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                  readOnly
                  disabled
                  {...apiClickLinkField}
                />
                <button
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-secondary text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                  type="button"
                  onClick={() => {
                    navigator.clipboard
                      .writeText(apiClickLinkField.value)
                      .then(() => {
                        toast.success('Текст скопирован!'); 
                      });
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
            </div>
          </div>

          <div className="space-y-2">
            <label
              className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              htmlFor=":r7h:-form-item"
            >
              Ссылка на приложение
            </label>
            <div
              className="mt-2 flex w-full items-center space-x-2"
              id=":r7h:-form-item"
              aria-describedby=":r7h:-form-item-description"
              aria-invalid="false"
            >
              <input
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="https://apps.apple.com/"
                disabled
                // value="https://apps.apple.com/app/id6741954265"
                {...appStoreLinkField}
              />
              <a
                target="_blank"
                href="https://apps.apple.com/app/id6741954265"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-secondary text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                type="button"
              >
                <svg
                  className="lucide lucide-external-link h-4 w-4"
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
                  <path d="M15 3h6v6"></path>
                  <path d="M10 14 21 3"></path>
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div
        className="mt-2 space-y-5 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        id="radix-:r73:-content-api"
        data-state="inactive"
        data-orientation="horizontal"
        role="tabpanel"
        aria-labelledby="radix-:r73:-trigger-api"
        hidden
        // tabindex="0"
      ></div>
      <div
        className="mt-2 space-y-3 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        id="radix-:r73:-content-links"
        data-state="inactive"
        data-orientation="horizontal"
        role="tabpanel"
        aria-labelledby="radix-:r73:-trigger-links"
        hidden
        // tabindex="0"
      ></div>
      <div
        className="mt-2 space-y-3 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        id="radix-:r73:-content-json"
        data-state="inactive"
        data-orientation="horizontal"
        role="tabpanel"
        aria-labelledby="radix-:r73:-trigger-json"
        hidden
        // tabindex="0"
      ></div>
      <div
        className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        id="radix-:r73:-content-notes"
        data-state="inactive"
        data-orientation="horizontal"
        role="tabpanel"
        aria-labelledby="radix-:r73:-trigger-notes"
        hidden
        // tabindex="0"
      ></div>
      <div
        className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        id="radix-:r73:-content-installs"
        data-state="inactive"
        data-orientation="horizontal"
        role="tabpanel"
        aria-labelledby="radix-:r73:-trigger-installs"
        hidden
        // tabindex="0"
      ></div>
      <div
        className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        id="radix-:r73:-content-logs"
        data-state="inactive"
        data-orientation="horizontal"
        role="tabpanel"
        aria-labelledby="radix-:r73:-trigger-logs"
        hidden
        // tabindex="0"
      ></div>
      <div
        className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        id="radix-:r73:-content-access"
        data-state="inactive"
        data-orientation="horizontal"
        role="tabpanel"
        aria-labelledby="radix-:r73:-trigger-access"
        hidden
        // tabindex="0"
      ></div>
      <div
        className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        id="radix-:r73:-content-push"
        data-state="inactive"
        data-orientation="horizontal"
        role="tabpanel"
        aria-labelledby="radix-:r73:-trigger-push"
        hidden
        // tabindex="0"
      ></div>
      <div
        className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        id="radix-:r73:-content-statuses"
        data-state="inactive"
        data-orientation="horizontal"
        role="tabpanel"
        aria-labelledby="radix-:r73:-trigger-statuses"
        hidden
        // tabindex="0"
      ></div>
      <div
        className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        id="radix-:r73:-content-postbacks"
        data-state="inactive"
        data-orientation="horizontal"
        role="tabpanel"
        aria-labelledby="radix-:r73:-trigger-postbacks"
        hidden
        // tabindex="0"
      ></div>
    </Fragment>
  );
});
