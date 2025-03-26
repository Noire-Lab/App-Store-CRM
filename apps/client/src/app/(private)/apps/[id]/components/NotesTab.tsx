import { UpdateAppFormSchema } from '@crm/shared';
import React, { FC, useId } from 'react';
import { Control, useController } from 'react-hook-form';
import { z } from 'zod';

export const NotesTab: FC<{
  control: Control<z.infer<typeof UpdateAppFormSchema>>;
}> = ({ control }) => {
  const notesId = useId();
  const { field: notes } = useController({
    control,
    name: 'notes',
  });

  return (
    <div
      role="tabpanel"
      className="mt-2 ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      <div className="space-y-2">
        <textarea
          className="flex h-48 min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          name="text"
          placeholder="Заметки"
          id={notesId}
          value={notes.value}
          onChange={notes.onChange}
        />
      </div>
    </div>
  );
};
