import { PushButton } from '@/components/modals/PushModal';
import { UpdateAppFormSchema } from '@crm/shared';
import React, { FC } from 'react';
import { Control } from 'react-hook-form';
import { z } from 'zod';

export const PushTab: FC<{
  control: Control<z.infer<typeof UpdateAppFormSchema>>;
}> = () => {
  return (
    <div className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none">
      <div className="flex flex-col rounded-xl bg-muted/50 p-5">
        <PushButton />
      </div>
    </div>
  );
};
