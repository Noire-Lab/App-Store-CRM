import { AppStatus, AppStatusHistory } from "prisma-package";

export const getLatestAppStatus = <T extends { createdDate?: string | Date }>(
  appStatusHistory: T[]
): T | null => {
  if (appStatusHistory.length === 0) return null;

  return [...appStatusHistory]
    .filter(item => item.createdDate)
    .sort((a, b) => new Date(b.createdDate!).getTime() - new Date(a.createdDate!).getTime())[0];
};

export const getStatusText = (status: AppStatus): string => {
  const statusTextMap: Record<AppStatus, string> = {
    PREPARE_FOR_SUBMISSION: "Подготовка к отправке",
    READY_FOR_REVIEW: "Готово к проверке",
    WAITING_FOR_REVIEW: "Ожидает проверку",
    IN_REVIEW: "В проверке",
    ACCEPTED: "Принято",
    REJECTED: "Отклонено",
    METADATA_REJECTED: "Метаданные отклонены",
    INVALID_BINARY: "Неверный бинарный файл",
    PENDING_DEVELOPER_RELEASE: "Ожидает релиз от разработчика",
    PENDING_APPLE_RELEASE: "Ожидает релиз от Apple",
    WAITING_FOR_EXPORT_COMPLIANCE: "Ожидание проверки на экспорт",
    READY_FOR_SALE: "Готово к продаже",
    DEVELOPER_REMOVED_FROM_SALE: "Снято с продажи разработчиком",
    REPLACED_WITH_NEW_VERSION: "Заменено новой версией",
    NOT_APPLICABLE: "Не применимо",
  };

  return statusTextMap[status] ?? "Неизвестно";
};
