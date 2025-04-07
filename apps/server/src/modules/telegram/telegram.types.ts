import { mapCommands } from './telegram.helpers';

const subscribe = '/subscribe';
const unsubscribe = '/unsubscribe';
const apps = '/apps';
const appstore_apps = '/appstore_apps';
const subscribe_status = '/subscribe_status';
const help = '/help';

export const TelegramBotCommands = {
  subscribe,
  unsubscribe,
  apps,
  appstore_apps,
  subscribe_status,
  help,
} as const;

export const TelegramBotCommandsMapToText = {
  [subscribe]: '🔔 Подписаться',
  [unsubscribe]: '🔕 Отписаться',
  [apps]: '📦 CRM-приложения',
  [appstore_apps]: '🛍 App Store приложения',
  [subscribe_status]: '📄 Мой статус подписки',
  [help]: '❓ Список всех команд',
} as const;

export const commands = mapCommands(TelegramBotCommandsMapToText);

const GROUP_GREETING =
  '👋 Привет! Я бот для отслеживания статусов приложений в App Store. ' +
  'Используйте команды для управления подписками и получения информации.' +
  '\n\n' +
  commands;
const COMMANDS_HINT = '🤖 Вот доступные команды бота:' + '\n\n' + commands;

export const TelegramBotText = {
  UNLINK:
    '🚫 Ваш аккаунт был отключен. Вы больше не будете получать обновления от этого бота.',
  NOLINK:
    '🚫 Ваш аккаунт не подключен. Пожалуйста, используйте ссылку из личного кабинета.',
  SUBSCRIBED_SUCCESS: '✅ Вы подписаны на обновления статусов.',
  UNSUBSCRIBED_SUCCESS: '❌ Вы отписались от обновлений статусов.',
  STATUS_SUBSCRIBED: '🔔 Вы подписаны на обновления статусов',
  STATUS_UNSUBSCRIBED: '🔕 Вы не подписаны на обновления статусов',
  NO_APPS_FOUND: '🚫 К вашему аккаунту не привязано ни одного приложения.',
  APP_STATUSES_HEADER: '📄 Статусы приложений:',
  START_TOKEN_MISSING:
    '❌ Токен не передан. Пожалуйста, используйте ссылку из личного кабинета.',
  START_LINK_EXPIRED:
    '❌ Ссылка недействительна или истекла. Попробуйте снова из личного кабинета.',
  START_SUCCESS: '✅ Telegram успешно привязан к вашему аккаунту!',
  START_ERROR: '❌ Произошла ошибка при привязке. Попробуйте позже.',
  GROUP_GREETING,
  COMMANDS: commands,
  COMMANDS_HINT,
  RECEIVE_USER_ID_FAIL: '❌ Не удалось получить ID пользователя.',
} as const;
