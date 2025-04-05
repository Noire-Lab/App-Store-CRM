import { AppStatus } from "prisma-package";

type StatusColors = {
  color: string;
  bgColor: string;
  hoverColor: string;
  borderColor: string;
};

export const getStatusColors = (status: AppStatus): StatusColors => {
  const colorMap: Record<AppStatus, StatusColors> = {
    PREPARE_FOR_SUBMISSION: {
      color: "text-orange-500",
      bgColor: "bg-orange-500/25",
      hoverColor: "hover:bg-orange-500/25",
      borderColor: "border-orange-500",
    },
    READY_FOR_REVIEW: {
      color: "text-blue-500",
      bgColor: "bg-blue-500/25",
      hoverColor: "hover:bg-blue-500/25",
      borderColor: "border-blue-500",
    },
    WAITING_FOR_REVIEW: {
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/25",
      hoverColor: "hover:bg-yellow-500/25",
      borderColor: "border-yellow-500",
    },
    IN_REVIEW: {
      color: "text-purple-500",
      bgColor: "bg-purple-500/25",
      hoverColor: "hover:bg-purple-500/25",
      borderColor: "border-purple-500",
    },
    ACCEPTED: {
      color: "text-green-500",
      bgColor: "bg-green-500/25",
      hoverColor: "hover:bg-green-500/25",
      borderColor: "border-green-500",
    },
    READY_FOR_SALE: {
      color: "text-green-500",
      bgColor: "bg-green-500/25",
      hoverColor: "hover:bg-green-500/25",
      borderColor: "border-green-500",
    },
    REJECTED: {
      color: "text-red-500",
      bgColor: "bg-red-500/25",
      hoverColor: "hover:bg-red-500/25",
      borderColor: "border-red-500",
    },
    METADATA_REJECTED: {
      color: "text-red-500",
      bgColor: "bg-red-500/25",
      hoverColor: "hover:bg-red-500/25",
      borderColor: "border-red-500",
    },
    INVALID_BINARY: {
      color: "text-red-500",
      bgColor: "bg-red-500/25",
      hoverColor: "hover:bg-red-500/25",
      borderColor: "border-red-500",
    },
    PENDING_DEVELOPER_RELEASE: {
      color: "text-indigo-500",
      bgColor: "bg-indigo-500/25",
      hoverColor: "hover:bg-indigo-500/25",
      borderColor: "border-indigo-500",
    },
    PENDING_APPLE_RELEASE: {
      color: "text-indigo-500",
      bgColor: "bg-indigo-500/25",
      hoverColor: "hover:bg-indigo-500/25",
      borderColor: "border-indigo-500",
    },
    WAITING_FOR_EXPORT_COMPLIANCE: {
      color: "text-indigo-500",
      bgColor: "bg-indigo-500/25",
      hoverColor: "hover:bg-indigo-500/25",
      borderColor: "border-indigo-500",
    },
    DEVELOPER_REMOVED_FROM_SALE: {
      color: "text-gray-500",
      bgColor: "bg-gray-500/25",
      hoverColor: "hover:bg-gray-500/25",
      borderColor: "border-gray-500",
    },
    REPLACED_WITH_NEW_VERSION: {
      color: "text-gray-500",
      bgColor: "bg-gray-500/25",
      hoverColor: "hover:bg-gray-500/25",
      borderColor: "border-gray-500",
    },
    NOT_APPLICABLE: {
      color: "text-red-500",
      bgColor: "bg-red-500/25",
      hoverColor: "hover:bg-red-500/25",
      borderColor: "border-red-500",
    },
  };
  const fallback: StatusColors = {
    color: "",
    bgColor: "",
    hoverColor: "",
    borderColor: "",
  };

  return colorMap[status] ?? fallback;
};

export function isAppFailed(status: AppStatus): boolean {
  const removed: AppStatus[] = [
    "DEVELOPER_REMOVED_FROM_SALE",
    "REPLACED_WITH_NEW_VERSION",
    "NOT_APPLICABLE",
    "REJECTED",
  ];
  return removed.includes(status);
}

export function isAppPending(status: AppStatus): boolean {
  const pending: AppStatus[] = [
    "IN_REVIEW",
    "PENDING_APPLE_RELEASE",
    "WAITING_FOR_EXPORT_COMPLIANCE",
    "WAITING_FOR_REVIEW",
    "PREPARE_FOR_SUBMISSION",
    "READY_FOR_REVIEW",
  ];
  return pending.includes(status);
}

export function isAppSuccess(status: AppStatus): boolean {
  const success: AppStatus[] = ["ACCEPTED", "READY_FOR_SALE"];
  return success.includes(status);
}

export function getAppIconsByStatus(status: AppStatus) {
  const success = isAppSuccess(status);
  const failed = isAppFailed(status);
  const pending = isAppPending(status);

  if (failed) {
    return {
      small: (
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
          className="lucide lucide-circle-x size-4"
        >
          <circle cx="12" cy="12" r="10"></circle>
          <path d="m15 9-6 6"></path>
          <path d="m9 9 6 6"></path>
        </svg>
      ),
    };
  }

  if (success) {
    return {
      small: (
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
          className="lucide lucide-check size-4"
        >
          <path d="M20 6 9 17l-5-5"></path>
        </svg>
      ),
    };
  }

  if (pending) {
    return {
      small: (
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
          className="lucide lucide-loader-circle animate-spin size-4"
        >
          <path d="M21 12a9 9 0 1 1-6.219-8.56"></path>
        </svg>
      ),
    };
  }
}
