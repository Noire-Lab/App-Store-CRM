

export enum TelegramBotText {
  SUBSCRIBED_SUCCESS = '✅ Вы подписаны на обновления статусов.',
  UNSUBSCRIBED_SUCCESS = '❌ Вы отписались от обновлений статусов.',
  STATUS_SUBSCRIBED = '🔔 Вы подписаны на обновления статусов',
  STATUS_UNSUBSCRIBED = '🔕 Вы не подписаны на обновления статусов',
  NO_APPS_FOUND = '🚫 К вашему аккаунту не привязано ни одного приложения.',
  APP_STATUSES_HEADER = '📄 Статусы приложений:',
  START_TOKEN_MISSING = '❌ Токен не передан. Пожалуйста, используйте ссылку из личного кабинета.',
  START_LINK_EXPIRED = '❌ Ссылка недействительна или истекла. Попробуйте снова из личного кабинета.',
  START_SUCCESS = '✅ Telegram успешно привязан к вашему аккаунту!\n\nИспользуйте:\n/subscribe - подписаться на обновления\n/unsubscribe - отписаться от обновлений',
  START_ERROR = '❌ Произошла ошибка при привязке. Попробуйте позже.',
}

export enum TelegramBotCommands {
  SUBSCRIBE = '🔔 Подписаться',
  UNSUBSCRIBE = '🔕 Отписаться',
  APPS = '📦 CRM-приложения',
  APPSTORE_APPS = '🛍 App Store приложения',
  SUBSCRIBE_STATUS = '📄 Мой статус подписки',
}
