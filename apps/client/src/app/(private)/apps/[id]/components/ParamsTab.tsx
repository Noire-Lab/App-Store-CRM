import { UpdateAppFormSchema } from '@crm/shared';
import React, { FC } from 'react';
import { Control } from 'react-hook-form';
import { z } from 'zod';

export const ParamsTab: FC<{
  control: Control<z.infer<typeof UpdateAppFormSchema>>;
}> = () => {
  return <div>ParamsTab</div>;
};
