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
import {
  TelegramBotCommands,
  TelegramBotText,
  TelegramBotCommandsMapToText,
} from './telegram.types';
import { commandRegex } from './telegram.helpers';

@Injectable()
export class TelegramService implements OnModuleInit {
  private readonly logger = new Logger(TelegramService.name);
  private readonly bot: TelegramBot;
  private readonly config: AppConfig;

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {
    this.config = this.configService.getOrThrow<AppConfig>(ConfigNames.APP);
    this.bot = new TelegramBot(this.config.telegramBotToken, {
      polling: true,
    });
  }

  onModuleInit() {
    this.setup();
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

    if (!!user?.telegramGroupIDs?.length) {
      await Promise.all(
        user?.telegramGroupIDs.map(async (id) => {
          const group = await this.prisma.telegramGroup.findUnique({
            where: {
              id,
            },
          });
          if (group) {
            this.bot
              .sendMessage(group.chatId, message)
              .catch((err) =>
                this.logger.error(`Failed to send to ${group.chatId}:`, err),
              );
          }
        }),
      );
    }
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
          telegramUserId: null,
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

  private async kickUserFromBot(telegramChatId: string) {
    try {
      // Send goodbye message
      await this.bot.sendMessage(telegramChatId, TelegramBotText.UNLINK, {
        reply_markup: {
          remove_keyboard: true,
        },
      });

      // Try to remove the chat (works in private chats)
      try {
        await this.bot.deleteChatStickerSet(telegramChatId);
        await this.bot.leaveChat(telegramChatId);
      } catch (leaveError) {
        this.logger.debug(
          `Couldn't automatically leave chat ${telegramChatId}`,
          leaveError,
        );
      }
    } catch (error) {
      this.logger.error('Failed to kick user from bot:', error);
      throw error;
    }
  }

  private start() {
    this.bot.onText(/\/start(?:\s+(.+))?/, async (msg, match) => {
      if (msg.chat.type !== 'private') {
        this.bot.sendMessage(
          msg.chat.id,
          'Команда /start доступна только в личных сообщениях с ботом.',
        );
        return;
      }
      if (!msg.from?.id) {
        this.bot.sendMessage(
          msg.chat.id,
          'Не удалось получить ID пользователя.',
        );
        return;
      }

      const telegramChatId = String(msg.chat.id);
      const telegramUserId = String(msg.from?.id);
      const telegramUsername = msg.from?.username || 'неизвестен';

      // 1. Сначала проверяем, есть ли уже пользователь с таким telegramChatId
      const user = await this.prisma.user.findUnique({
        where: { telegramChatId, telegramUserId },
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
                { text: TelegramBotCommands.subscribe },
                { text: TelegramBotCommands.unsubscribe },
              ],
              [
                { text: TelegramBotCommands.apps },
                { text: TelegramBotCommands.appstore_apps },
              ],
              [{ text: TelegramBotCommands.subscribe_status }],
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
            telegramUserId,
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
                { text: TelegramBotCommands.subscribe },
                { text: TelegramBotCommands.unsubscribe },
              ],
              [
                { text: TelegramBotCommands.apps },
                { text: TelegramBotCommands.appstore_apps },
              ],
              [{ text: TelegramBotCommands.subscribe_status }],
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
      const commands = Object.entries(TelegramBotCommandsMapToText);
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
    this.bot.on('new_chat_members', async (msg: TelegramBot.Message) => {
      if (!msg.from?.id) {
        this.bot.sendMessage(msg.chat.id, TelegramBotText.RECEIVE_USER_ID_FAIL);
        return;
      }
      const info = await this.bot.getMe();
      const added = msg.new_chat_members?.some(
        (member) => member.id === info.id,
      );
      const telegramGroupId = String(msg.chat.id);

      if (added) {
        const group = await this.prisma.telegramGroup.upsert({
          where: {
            chatId: telegramGroupId,
          },
          create: {
            chatId: telegramGroupId,
          },
          update: {
            chatId: telegramGroupId,
          },
        });
        await this.prisma.user.update({
          where: {
            telegramUserId: String(msg.from.id),
          },
          data: {
            telegramGroupIDs: {
              push: group.id,
            },
          },
        });

        this.bot.sendMessage(msg.chat.id, TelegramBotText.GROUP_GREETING);
      }
    });
    this.bot.on('left_chat_member', async (msg: TelegramBot.Message) => {
      if (!msg.from?.id) {
        this.bot.sendMessage(msg.chat.id, TelegramBotText.RECEIVE_USER_ID_FAIL);
        return;
      }
    
      const info = await this.bot.getMe();
      const telegramGroupId = String(msg.chat.id);
      const telegramUserId = String(msg.from.id);
    
      if (msg.left_chat_member?.id === info.id) {
        try {
          const group = await this.prisma.telegramGroup.delete({
            where: { chatId: telegramGroupId },
          });
    
          const user = await this.prisma.user.findUnique({
            where: {
              telegramUserId,
            },
            select: {
              telegramGroupIDs: true,
            },
          });
    
          if (user?.telegramGroupIDs?.length) {
            const updatedGroupIDs = user.telegramGroupIDs.filter((id) => id !== group.id);
    
            await this.prisma.user.update({
              where: {
                telegramUserId,
              },
              data: {
                telegramGroupIDs: {
                  set: updatedGroupIDs,
                },
              },
            });
          }
        } catch (error) {
          this.logger.debug(`Error removing group ${msg.chat.id}:`, error);
        }
      }
    });
    this.bot.on('migrate_to_chat_id', async (msg: TelegramBot.Message) => {
      const oldChatId = String(msg.chat.id);
      const newChatId = String(msg.migrate_to_chat_id);

      try {
        await this.prisma.telegramGroup.updateMany({
          where: { chatId: oldChatId },
          data: { chatId: newChatId },
        });
      } catch (error) {
        this.logger.error('Error handling group migration:', error);
      }
    });
    // Handle group chat title updates
    // this.bot.on('chat_title', async (msg: TelegramBot.Message) => {
    //   if (msg.chat?.title) {
    //     try {
    //       await this.prisma.telegramGroup.update({
    //         where: { chatId: String(msg.chat.id) },
    //         data: { title: msg.chat.title },
    //       });
    //     } catch (error) {
    //       this.logger.debug(
    //         `Error updating group title for ${msg.chat.id}:`,
    //         error,
    //       );
    //     }
    //   }
    // });
    this.bot.onText(
      commandRegex(TelegramBotCommands.subscribe),
      async (msg) => {
        if (!msg.from?.id) {
          this.bot.sendMessage(
            msg.chat.id,
            TelegramBotText.RECEIVE_USER_ID_FAIL,
          );
          return;
        }

        const telegramChatId = String(msg.chat.id);
        const telegramUserId = String(msg.from?.id);
        const user = await this.prisma.user.findUnique({
          where: { telegramUserId },
        });

        if (!user?.telegramUserId) {
          this.bot.sendMessage(msg.chat.id, TelegramBotText.NOLINK);
          return;
        }

        await this.prisma.user.update({
          where: { telegramUserId },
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
      commandRegex(TelegramBotCommands.unsubscribe),
      async (msg) => {
        if (!msg.from?.id) {
          this.bot.sendMessage(
            msg.chat.id,
            TelegramBotText.RECEIVE_USER_ID_FAIL,
          );
          return;
        }

        const telegramChatId = String(msg.chat.id);
        const telegramUserId = String(msg.from?.id);
        const user = await this.prisma.user.findUnique({
          where: { telegramUserId },
        });

        if (!user?.telegramUserId) {
          this.bot.sendMessage(msg.chat.id, TelegramBotText.NOLINK);
          return;
        }

        await this.prisma.user.update({
          where: { telegramUserId },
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
      commandRegex(TelegramBotCommands.subscribe_status),
      async (msg) => {
        if (!msg.from?.id) {
          this.bot.sendMessage(
            msg.chat.id,
            TelegramBotText.RECEIVE_USER_ID_FAIL,
          );
          return;
        }

        const telegramChatId = String(msg.chat.id);
        const telegramUserId = String(msg.from?.id);
        const user = await this.prisma.user.findUnique({
          where: {
            telegramUserId,
          },
          include: {
            subscription: true,
          },
        });

        if (!user?.telegramUserId) {
          this.bot.sendMessage(msg.chat.id, TelegramBotText.NOLINK);
          return;
        }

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
      commandRegex(TelegramBotCommands.appstore_apps),
      async (msg) => {
        if (!msg.from?.id) {
          this.bot.sendMessage(
            msg.chat.id,
            TelegramBotText.RECEIVE_USER_ID_FAIL,
          );
          return;
        }

        const telegramChatId = String(msg.chat.id);
        const telegramUserId = String(msg.from?.id);
        const user = await this.prisma.user.findUnique({
          where: {
            telegramUserId,
          },
        });

        if (!user?.telegramUserId) {
          this.bot.sendMessage(msg.chat.id, TelegramBotText.NOLINK);
          return;
        }

        const apps = await this.prisma.app.findMany({
          where: {
            user: {
              telegramUserId,
            },
          },
          include: {
            appStatusHistory: true,
          },
        });

        if (!apps.length) {
          this.bot.sendMessage(telegramChatId, TelegramBotText.NO_APPS_FOUND);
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
    this.bot.onText(commandRegex(TelegramBotCommands.apps), async (msg) => {
      if (!msg.from?.id) {
        this.bot.sendMessage(
          msg.chat.id,
          'Не удалось получить ID пользователя.',
        );
        return;
      }

      const telegramChatId = String(msg.chat.id);
      const telegramUserId = String(msg.from?.id);
      const user = await this.prisma.user.findUnique({
        where: {
          telegramUserId,
        },
      });

      if (!user?.telegramUserId) {
        this.bot.sendMessage(msg.chat.id, TelegramBotText.NOLINK);
        return;
      }

      const apps = await this.prisma.app.findMany({
        where: {
          linkedToCrm: true,
          user: {
            telegramUserId,
          },
        },
        include: {
          appStatusHistory: true,
        },
      });

      if (!apps.length) {
        this.bot.sendMessage(telegramChatId, TelegramBotText.NO_APPS_FOUND);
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
    this.bot.onText(commandRegex(TelegramBotCommands.help), async (msg) => {
      if (!msg.from?.id) {
        this.bot.sendMessage(msg.chat.id, TelegramBotText.RECEIVE_USER_ID_FAIL);
        return;
      }

      const telegramUserId = String(msg.from?.id);
      const user = await this.prisma.user.findUnique({
        where: {
          telegramUserId,
        },
      });

      if (!user?.telegramUserId) {
        this.bot.sendMessage(msg.chat.id, TelegramBotText.NOLINK);
        return;
      }
      this.bot.sendMessage(msg.chat.id, TelegramBotText.COMMANDS_HINT);
    });
  }
}
