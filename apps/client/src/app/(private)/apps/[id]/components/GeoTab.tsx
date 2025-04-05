'use client';
import { Select } from '@/components/ui/Select';
import { countries, UpdateAppFormSchema } from '@crm/shared';
import { FC, memo, useMemo } from 'react';
import { Control, useController } from 'react-hook-form';
import { z } from 'zod';

type SelectOption = {
  value: string;
  label: string;
};

type TabType = 'geo' | 'geoBlocked';

export const GeoTab: FC<{
  control: Control<z.infer<typeof UpdateAppFormSchema>>;
  type: TabType;
}> = memo(({ control, type = 'geo' }) => {
  const { field: isAllGeoAllowed } = useController({
    control,
    name: 'isAllGeoAllowed',
  });

  const { field: geo } = useController({
    control,
    name: type,
  });

  const countriesTransformed = useMemo(
    () =>
      countries.map(({ name }) => ({
        label: name,
        value: name,
      })),
    [countries],
  );

  const handleOnChange =
    (type: TabType) => (selected: any, actionMeta: any) => {
      const selectedCountries = selected
        .map((option: SelectOption) => {
          return countries.find((country) => country.name === option.value);
        })
        .filter(Boolean);
      geo.onChange(selectedCountries);
    };

  const handleGeoRemove = (option: { name: string }) => () =>
    geo.onChange(() => {
      return geo?.value?.filter(({ name }) => name !== option.name);
    });

  const handleReset = () => geo.onChange([]);

  const isDisabled = type == 'geo' && isAllGeoAllowed.value;

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
      <div className="flex flex-col space-y-1.5 p-6">
        <h3 className="flex justify-between text-lg font-semibold tracking-tight">
          {type === 'geo' && (
            <span className="flex items-center">
              <svg
                className="lucide lucide-earth me-2 h-5 w-5 text-foreground"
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
                <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54"></path>
                <path d="M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"></path>
                <path d="M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"></path>
                <circle cx="12" cy="12" r="10"></circle>
              </svg>
              ГЕО
            </span>
          )}

          {type === 'geoBlocked' && (
            <span className="flex items-center">
              <svg
                className="lucide lucide-earth-lock me-2 h-5 w-5 text-red-800"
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
                <path d="M7 3.34V5a3 3 0 0 0 3 3"></path>
                <path d="M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"></path>
                <path d="M21.54 15H17a2 2 0 0 0-2 2v4.54"></path>
                <path d="M12 2a10 10 0 1 0 9.54 13"></path>
                <path d="M20 6V4a2 2 0 1 0-4 0v2"></path>
                <rect width="8" height="5" x="14" y="6" rx="1"></rect>
              </svg>
              Закрыть ГЕО
            </span>
          )}

          <div className="flex gap-3">
            {type === 'geo' && (
              <button
                className="flex h-9 cursor-pointer items-center justify-center gap-2 rounded-md bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-muted hover:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 data-[state=off]:text-muted-foreground data-[state=on]:bg-green-500/30 data-[state=on]:text-accent-foreground"
                type="button"
                onClick={() => {
                  isAllGeoAllowed.onChange(!isAllGeoAllowed.value);
                }}
              >
                {isAllGeoAllowed.value && (
                  <svg
                    className="lucide lucide-circle-check h-4 w-4 text-green-500"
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
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="m9 12 2 2 4-4"></path>
                  </svg>
                )}
                {!isAllGeoAllowed.value && (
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
                    className="lucide lucide-circle-x h-4 w-4"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <path d="m15 9-6 6"></path>
                    <path d="m9 9 6 6"></path>
                  </svg>
                )}
                <span className="hidden lg:block">Все страны</span>
              </button>
            )}

            <button
              className="inline-flex h-9 cursor-pointer items-center justify-center rounded-md bg-destructive px-3 text-sm font-medium whitespace-nowrap text-destructive-foreground ring-offset-background transition-colors hover:bg-destructive/90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
              type="button"
              onClick={handleReset}
            >
              Очистить
            </button>
          </div>
        </h3>
      </div>
      <div className="p-6 pt-0">
        <ul className="mb-3 flex flex-wrap gap-2">
          {countries &&
            !!geo?.value?.length &&
            geo?.value?.map((option) => {
              const currentCountry = countries.find(
                (country) => country.name === option.name,
              );
              return (
                <div
                  key={option.name}
                  className="flex items-center gap-2 rounded-lg bg-muted px-3 py-1"
                >
                  <span className="flex items-center">
                    <img
                      className="me-2 rounded"
                      alt={`${option.name} icon`}
                      loading="eager"
                      width="25"
                      height="20"
                      decoding="async"
                      data-nimg="1"
                      src={currentCountry?.flag}
                    />
                    {option.name}
                  </span>
                  <button
                    className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-md text-sm font-medium whitespace-nowrap text-red-500 ring-offset-background transition-colors hover:bg-accent hover:text-red-700 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
                    type="button"
                    onClick={handleGeoRemove(option)}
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
                  </button>
                </div>
              );
            })}
        </ul>

        <Select
          isDisabled={isDisabled}
          isMulti
          isSearchable
          options={countriesTransformed}
          value={
            geo?.value?.map(({ name }) => ({ value: name, label: name })) ?? []
          }
          onChange={handleOnChange('geo')}
          placeholder={isDisabled ? 'Поле Неактивно' : 'Введите страну'}
          noOptionsMessage={() => 'Страна не найдена'}
        />
      </div>
    </div>
  );
});
