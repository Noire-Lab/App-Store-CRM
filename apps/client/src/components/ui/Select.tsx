import React, { FC } from 'react';
import ReactSelect, { Props } from 'react-select';

export type SelectOption = {
  value: string;
  label: string;
};

export const Select: FC<Props & { ref?: React.Ref<any> }> = ({
  ref,
  styles,
  components,
  ...props
}) => {
  return (
    <ReactSelect
      ref={ref}
      components={{
        MultiValueContainer: () => null,
        MultiValueRemove: () => null,
        ClearIndicator: () => null,
        DropdownIndicator: null,
        IndicatorSeparator: null,
        ...components,
      }}
      styles={{
        control: (base, state) => ({
          ...base,
          background: 'var(--color-background)!important',
          borderRadius: 'var(--radius-md)',
          borderColor: 'var(--color-border)!important',
          fontSize: 'var(--text-sm)',
          height: '40px',

          // color: 'var(--color-sidebar-accent-foreground)!important',
          paddingLeft: '6px',
          ...styles?.control,
        }),
        placeholder: (base, state) => ({
          ...base,
          color: 'var(--color-muted-foreground)',
          fontSize: 'var(--text-sm)',
          ...styles?.placeholder,
        }),
        input: (base, state) => ({
          ...base,
          // color: 'red!important',
          color: 'var(--color-foreground)!important',
          ...styles?.input,
        }),
        menu: (base, state) => ({
          ...base,
          background: 'var(--color-background)',
          fontSize: 'var(--text-sm)',

          ...styles?.menu,
        }),
        singleValue: (base) => ({
          ...base,
          color: 'var(--color-foreground)!important',
        }),
        option: (base, state) => ({
          background: 'var(--color-background)',
          padding: '8px',

          cursor: 'pointer',
          ':hover': {
            backgroundColor:
              'color-mix(in oklab, var(--color-muted) 50%, transparent)',
          },
          ...styles?.option,
        }),
      }}
      {...props}
    />
  );
};
