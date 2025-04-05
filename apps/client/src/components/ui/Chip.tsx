import { getStatusColors } from "@/lib/helpers";
import { getStatusText } from "@crm/shared";
import clsx from "clsx";
import { AppStatus } from "prisma-package";
import { FC } from "react";

export const Chip: FC<{ status: AppStatus }> = ({ status }) => {
  if (!status) return null;

  const { color, bgColor, hoverColor, borderColor } = getStatusColors(status);
  const statusText = getStatusText(status);

  return (
    <div
      className={clsx(
        "inline-flex items-center rounded-lg border border-none px-2.5 py-0.5 text-xs font-semibold transition-colors",
        "focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-none",
        color,
        bgColor,
        hoverColor,
        borderColor && `border ${borderColor}`
      )}
    >
      {statusText}
    </div>
  );
};