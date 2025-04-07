import { AppConfig } from '@/common/config/app.config';
import { ConfigNames } from '@/common/types/config';
import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OnEvent } from '@nestjs/event-emitter';
import * as TelegramBot from 'node-telegram-bot-api';
import { PrismaService } from '../prisma/prisma.service';
import { AppleAppStatus } from '../apple/apple.types';
import { AppleAppNewStatusEvent } from '../apple/apple.dto';
import { getLatestAppStatus, getStatusText } from '@crm/shared';
import { v4 as uuidv4 } from 'uuid';
import { TelegramBotCommands, TelegramBotText } from './telegram.types';
import { commandRegex } from './telegram.helpers';

@Injectable()
export class TelegramService implements OnModuleInit {
  private readonly logger = new Logger(TelegramService.name);
  private readonly bot: TelegramBot;
  private readonly config: AppConfig;
  private botInfo: TelegramBot.User;

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    this.config = this.configService.getOrThrow<AppConfig>(ConfigNames.APP);
    this.bot = new TelegramBot(this.config.telegramBotToken, {
      polling: true,
    });
  }

  async onModuleInit() {
    this.botInfo = await this.bot.getMe();
    this.setup();
    this.setupCommands();
  }

  @OnEvent(AppleAppStatus.NEW)
  async handleNewStatus({ userId, appStatusHistory }: AppleAppNewStatusEvent) {
    const createdDate = new Date(appStatusHistory.createdDate);
    const formattedDate = createdDate.toLocaleString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    const status = getStatusText(appStatusHistory.appStoreState);
    const message = `📱 Приложение: *${appStatusHistory.app.name}*\n\n🔄 Статус: *${status}*\n\n🕒 Время: *${formattedDate}*.`;
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
        subscription: {
          subscribed: true,
        },
      },
      include: {
        subscription: true,
      },
    });

    if (user?.telegramChatId) {
      this.bot
        .sendMessage(user.telegramChatId, message)
        .catch((err) =>
          this.logger.error(`Failed to send to ${user.telegramChatId}:`, err),
        );
    }
  }

  async generateTelegramLinkWithToken(userId: string) {
    const token = uuidv4();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);
    const telegramToken = await this.prisma.telegramToken.upsert({
      where: {
        userId,
      },
      create: {
        userId,
        expiresAt,
        token,
      },
      update: {
        userId,
        expiresAt,
        token,
      },
    });
    const { username } = await this.bot.getMe();
    const link = `https://t.me/${username}?start=${telegramToken.token}`;
    return link;
  }

  async unlinkTelegramAccount(telegramChatId: string) {
    try {
      const user = await this.prisma.user.findUnique({
        where: { telegramChatId },
        include: {
          subscription: true,
          telegramToken: true,
        },
      });

      if (!user) {
        throw new Error('User not found');
      }

      // Perform the unlinking
      const result = await this.prisma.user.update({
        where: { telegramChatId },
        data: {
          telegramChatId: null,
          telegramUsername: null,
          ...(user.subscription ? { subscription: { delete: true } } : {}),
          ...(user.telegramToken ? { telegramToken: { delete: true } } : {}),
        },
      });

      // Kick the user from the bot
      await this.kickUserFromBot(telegramChatId);

      return result;
    } catch (error) {
      this.logger.error('Failed to unlink Telegram account:', error);
      throw error;
    }
  }

  private async kickUserFromBot(chatId: string) {
    try {
      // Send goodbye message
      await this.bot.sendMessage(chatId, TelegramBotText.UNLINK, {
        reply_markup: {
          remove_keyboard: true,
        },
      });

      // Try to remove the chat (works in private chats)
      try {
        await this.bot.deleteChatStickerSet(chatId);
        await this.bot.leaveChat(chatId);
      } catch (leaveError) {
        this.logger.debug(
          `Couldn't automatically leave chat ${chatId}`,
          leaveError,
        );
      }
    } catch (error) {
      this.logger.error('Failed to kick user from bot:', error);
      throw error;
    }
  }

  private setupCommands() {
    this.bot.setMyCommands(
      [
        { command: 'start', description: 'Запуск бота' },
        { command: 'subscribe', description: 'Подписка на обновления' },
        { command: 'unsubscribe', description: 'Отписка от обновлений' },
        { command: 'apps', description: 'Список приложений' },
        { command: 'appstore_apps', description: 'Приложения из магазина' },
        { command: 'subscribe_status', description: 'Статус подписки' },
      ],
      {
        scope: { type: 'all_private_chats' },
        language_code: 'ru',
      },
    );
  }

  private start() {
    this.bot.onText(/\/start(?:\s+(.+))?/, async (msg, match) => {
      const telegramChatId = String(msg.chat.id);
      const telegramUserId = String(msg.from?.id);
      console.log(telegramUserId, 'telegramUserId');
      const telegramUsername = msg.from?.username || 'неизвестен';

      if (msg.chat.type !== 'private') {
        this.bot.sendMessage(
          telegramChatId,
          'Команда /start доступна только в личных сообщениях с ботом.',
        );
        return;
      }

      // 1. Сначала проверяем, есть ли уже пользователь с таким telegramChatId
      const user = await this.prisma.user.findUnique({
        where: { telegramChatId },
        include: {
          subscription: true,
        },
      });

      // 2. Если пользователь найден и уже привязан - сразу показываем команды
      if (user) {
        this.bot.sendMessage(telegramChatId, TelegramBotText.START_SUCCESS, {
          reply_markup: {
            keyboard: [
              [
                { text: TelegramBotCommands['/subscribe'] },
                { text: TelegramBotCommands['/unsubscribe'] },
              ],
              [
                { text: TelegramBotCommands['/apps'] },
                { text: TelegramBotCommands['/appstore_apps'] },
              ],
              [{ text: TelegramBotCommands['/subscribe_status'] }],
            ],
            resize_keyboard: true,
          },
        });
        return;
      }

      // 3. Если пользователя нет или не привязан - проверяем токен
      if (!match || !match[1]) {
        this.bot.sendMessage(
          telegramChatId,
          TelegramBotText.START_TOKEN_MISSING,
        );
        return;
      }

      const token = match[1];

      try {
        const telegramToken = await this.prisma.telegramToken.findUnique({
          where: { token },
          include: {
            user: true,
          },
        });

        if (!telegramToken || new Date() > new Date(telegramToken.expiresAt)) {
          if (telegramToken) {
            await this.prisma.telegramToken.delete({
              where: { token },
            });
          }
          this.bot.sendMessage(
            telegramChatId,
            TelegramBotText.START_LINK_EXPIRED,
          );
          return;
        }

        // 4. Привязываем аккаунт
        await this.prisma.user.update({
          where: { id: telegramToken.userId },
          data: {
            telegramChatId,
            telegramUsername,
            subscription: {
              connectOrCreate: {
                where: {
                  userId: telegramToken.userId,
                },
                create: {
                  subscribed: true,
                },
              },
            },
          },
        });

        await this.prisma.telegramToken.delete({
          where: { token },
        });

        // 5. Показываем команды после успешной привязки
        this.bot.sendMessage(telegramChatId, TelegramBotText.START_SUCCESS, {
          reply_markup: {
            keyboard: [
              [
                { text: TelegramBotCommands['/subscribe'] },
                { text: TelegramBotCommands['/unsubscribe'] },
              ],
              [
                { text: TelegramBotCommands['/apps'] },
                { text: TelegramBotCommands['/appstore_apps'] },
              ],
              [{ text: TelegramBotCommands['/subscribe_status'] }],
            ],
            resize_keyboard: true,
          },
        });
      } catch (e) {
        this.logger.error('Failed to process /start command:', e);
        this.bot.sendMessage(telegramChatId, TelegramBotText.START_ERROR);
      }
    });
  }

  private async setup() {
    this.start();

    this.bot.on('inline_query', async (query: TelegramBot.InlineQuery) => {
      const searchQuery = query.query.toLowerCase();
      const commands = Object.entries(TelegramBotCommands);
      const filteredCommands = commands.filter(
        ([command, desc]) =>
          command.toLowerCase().includes(searchQuery) ||
          desc.toLowerCase().includes(searchQuery),
      );
      const results: TelegramBot.InlineQueryResult[] = filteredCommands.map(
        ([command, desc], index) => {
          return {
            id: String(index),
            type: 'article',
            title: desc,
            description: command,
            input_message_content: {
              message_text: command,
            },
            hide_url: true,
          };
        },
      );

      if (results.length === 0) {
        results.push({
          type: 'article',
          id: '404',
          title: 'Команда не найдена',
          description: 'Попробуйте другой запрос',
          input_message_content: {
            message_text: '/help',
          },
          hide_url: true,
        });
      }

      await this.bot.answerInlineQuery(query.id, results, {
        cache_time: 300,
        is_personal: false,
      });
    });
    this.bot.onText(
      commandRegex(TelegramBotCommands['/subscribe']),
      async (msg) => {
        const telegramChatId = String(msg.chat.id);

        await this.prisma.user.update({
          where: { telegramChatId },
          data: {
            subscription: {
              update: {
                subscribed: true,
              },
            },
          },
        });

        this.bot.sendMessage(
          telegramChatId,
          TelegramBotText.SUBSCRIBED_SUCCESS,
        );
      },
    );
    this.bot.onText(
      commandRegex(TelegramBotCommands['/unsubscribe']),
      async (msg) => {
        const telegramChatId = String(msg.chat.id);

        await this.prisma.user.update({
          where: { telegramChatId },
          data: {
            subscription: {
              update: {
                subscribed: false,
              },
            },
          },
        });

        this.bot.sendMessage(
          telegramChatId,
          '❌ Вы отписались от обновлений статусов.',
        );
      },
    );
    this.bot.onText(
      commandRegex(TelegramBotCommands['/subscribe_status']),
      async (msg) => {
        const telegramChatId = String(msg.chat.id);
        const user = await this.prisma.user.findUnique({
          where: {
            telegramChatId,
          },
          include: {
            subscription: true,
          },
        });
        const subscribed = user?.subscription?.subscribed;

        this.bot.sendMessage(
          telegramChatId,
          subscribed
            ? TelegramBotText.STATUS_SUBSCRIBED
            : TelegramBotText.STATUS_UNSUBSCRIBED,
        );
      },
    );
    this.bot.onText(
      commandRegex(TelegramBotCommands['/appstore_apps']),
      async (msg) => {
        const telegramChatId = String(msg.chat.id);
        const apps = await this.prisma.app.findMany({
          where: {
            user: {
              telegramChatId,
            },
          },
          include: {
            appStatusHistory: true,
          },
        });

        if (!apps.length) {
          this.bot.sendMessage(
            telegramChatId,
            '🚫 К вашему аккаунту не привязано ни одного приложения.',
          );
          return;
        }

        const message = apps
          .map(({ name, appStatusHistory }) => {
            const status = getLatestAppStatus(appStatusHistory);
            const statusText = getStatusText(status?.appStoreState!);
            return `📱 ${name}: ${statusText}`;
          })
          .join('\n');

        this.bot.sendMessage(
          telegramChatId,
          `📄 Статусы приложений:\n\n${message}`,
        );
      },
    );
    this.bot.onText(commandRegex(TelegramBotCommands['/apps']), async (msg) => {
      const telegramChatId = String(msg.chat.id);
      const apps = await this.prisma.app.findMany({
        where: {
          linkedToCrm: true,
          user: {
            telegramChatId,
          },
        },
        include: {
          appStatusHistory: true,
        },
      });

      if (!apps.length) {
        this.bot.sendMessage(
          telegramChatId,
          '🚫 К вашему аккаунту не привязано ни одного приложения.',
        );
        return;
      }

      const message = apps
        .map(({ name, appStatusHistory }) => {
          const status = getLatestAppStatus(appStatusHistory);
          const statusText = getStatusText(status?.appStoreState!);
          return `📱 ${name}: ${statusText}`;
        })
        .join('\n');

      this.bot.sendMessage(
        telegramChatId,
        `📄 Статусы приложений:\n\n${message}`,
      );
    });
    this.bot.on('new_chat_members', async (msg: TelegramBot.Message) => {
      const botInfo = await this.bot.getMe();
      const botWasAdded = msg.new_chat_members?.some(
        (member) => member.id === botInfo.id,
      );

      if (botWasAdded) {
        this.prisma.telegramGroup.create({
          data: {
            chatId: String(msg.chat.id),
          },
        });
        this.bot.sendMessage(msg.chat.id, TelegramBotText.GROUP_GREETING);
      }
    });
  }

  private async handleCommandInGroupChat() {
    this.bot.on('message', async (msg: TelegramBot.Message) => {
      const isGroupChatMessage =
        msg.chat.type === 'private' &&
        msg.text &&
        msg.from?.id 
        // && msg.text.includes(`@${this.botInfo.username}`);

      if (isGroupChatMessage) {
        console.log(msg.text, 'this is command to the bot');
      }
    });
  }
}
