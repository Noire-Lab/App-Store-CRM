import { generateTelegraphLinks, useDeepCompareEffect } from '@/lib';
import { UpdateAppFormSchema } from '@crm/shared';
import { useMutation } from '@tanstack/react-query';
import { FC, useId } from 'react';
import { Control, useController } from 'react-hook-form';
import toast from 'react-hot-toast';
import { z } from 'zod';
import { TabProps } from './components.types';

export const LinksTab: FC<TabProps> = ({ control, app }) => {
  const contactEmailId = useId();
  const supportLinkId = useId();
  const privacyPolicyLinkId = useId();
  const { field: contactEmail } = useController({
    control,
    name: 'contactEmail',
  });
  const { field: supportUrl } = useController({
    control,
    name: 'supportUrl',
  });
  const { field: privacyPolicyUrl } = useController({
    control,
    name: 'privacyPolicyUrl',
  });

  const { data, mutateAsync } = useMutation({
    mutationKey: ['generate-links'],
    mutationFn: generateTelegraphLinks,
  });

  useDeepCompareEffect(() => {
    if (data?.isSuccess) {
      supportUrl.onChange(data?.result?.supportUrl);
      privacyPolicyUrl.onChange(data?.result?.privacyPolicyUrl);
    }
  }, [
    data?.result?.supportUrl,
    data?.result?.privacyPolicyUrl,
    data?.isSuccess,
    data,
  ]);

  return (
    <div
      className="mt-2 space-y-3 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
      role="tabpanel"
    >
      <div className="space-y-3">
        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            htmlFor={contactEmailId}
          >
            Email
          </label>
          <input
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            id={contactEmailId}
            placeholder="example@gmail.com"
            type="email"
            value={contactEmail.value}
            onChange={contactEmail.onChange}
          />
        </div>
        <button
          className="inline-flex h-9 cursor-pointer items-center justify-center rounded-md bg-primary px-3 text-sm font-medium whitespace-nowrap text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
          type="button"
          onClick={async () => {
            if (contactEmail.value && app.appStoreId) {
              await mutateAsync({
                id: app.appStoreId,
                email: contactEmail.value
              });
            } else {
              toast.error('Требуется данные App Store и почта!')
            }
          }}
        >
          Сгенерировать
        </button>
        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            htmlFor={supportLinkId}
          >
            Контакты
          </label>
          <div className="flex gap-2">
            <input
              id={supportLinkId}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              value={supportUrl.value}
              onChange={supportUrl.onChange}
              placeholder="Support"
            />
            <button
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-secondary text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
              type="button"
              onClick={() => {
                if (supportUrl.value) {
                  navigator.clipboard.writeText(supportUrl.value).then(() => {
                    toast.success('Текст скопирован!'); // Optional: Show confirmation
                  });
                }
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
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
              </svg>
            </button>
            <a target="_blank" href={supportUrl.value}>
              <button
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
              </button>
            </a>
          </div>
        </div>
        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            htmlFor={privacyPolicyLinkId}
          >
            Политика конфиденциальности
          </label>
          <div className="flex gap-2">
            <input
              id={privacyPolicyLinkId}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
              value={privacyPolicyUrl.value}
              onChange={privacyPolicyUrl.onChange}
              placeholder="Privacy Policy"
            />
            <button
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-secondary text-sm font-medium whitespace-nowrap text-secondary-foreground ring-offset-background transition-colors hover:bg-secondary/80 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
              type="button"
              onClick={() => {
                if (privacyPolicyUrl.value) {
                  navigator.clipboard
                    .writeText(privacyPolicyUrl.value)
                    .then(() => {
                      toast.success('Текст скопирован!'); // Optional: Show confirmation
                    });
                }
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
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect>
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>
              </svg>
            </button>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={privacyPolicyUrl.value}
            >
              <button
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
              </button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
