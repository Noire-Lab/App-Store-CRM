import { AppConfig } from '@/common/config/app.config';
import { ConfigNames } from '@/common/types/config';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as TelegramBot from 'node-telegram-bot-api';
import { PrismaService } from '../prisma/prisma.service';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class TelegramService implements OnModuleInit {
  private readonly bot: TelegramBot;
  private readonly appConfig: AppConfig;

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
    private readonly eventEmitter: EventEmitter2,
  ) {
    const config = this.configService.getOrThrow<AppConfig>(ConfigNames.APP);
    this.appConfig = config;

    this.bot = new TelegramBot(config.telegramBotToken, {
      polling: true,
    });
  }

  onModuleInit() {
    this.setupBotCommands();
  }

  async sendNotification(eventId: string, message: string) {
    const subscribers = await this.prisma.subscription.findMany({
      where: { eventId },
      include: { user: true },
    });

    for (const sub of subscribers) {
      this.bot.sendMessage(sub.user.id, message);
    }
  }

  private async setupBotCommands() {
    this.bot.on('new_chat_members', (msg) => {
      this.bot.sendMessage(msg.chat.id, 'Hello');
    });
    this.bot.onText(/\/subscribe (.+)/, async (msg, match) => {
      const chatId = msg.chat.id;
      const userId = msg.from?.id.toString();
      const eventId = match ? match[1] : null;

      if (!userId) {
        return this.bot.sendMessage(
          chatId,
          'Please provide an user ID: /subscribe USER_ID',
        );
      }

      if (!eventId) {
        return this.bot.sendMessage(
          chatId,
          'Please provide an event ID: /subscribe EVENT_ID',
        );
      }

      const event = await this.prisma.event.findUnique({
        where: { id: eventId },
      });

      if (!event) {
        return this.bot.sendMessage(chatId, 'Event not found.');
      }

      await this.prisma.subscription.create({
        data: {
          userId,
          eventId,
        },
      });

      this.bot.sendMessage(chatId, `Subscribed to event ${event.name}`);
    });

    this.bot.onText(/\/unsubscribe (.+)/, async (msg, match) => {
      const chatId = msg.chat.id;
      const userId = msg.from?.id.toString();
      const eventId = match ? match[1] : null;

      if (!eventId) {
        return this.bot.sendMessage(
          chatId,
          'Please provide an event ID: /unsubscribe EVENT_ID',
        );
      }

      await this.prisma.subscription.deleteMany({
        where: { userId, eventId },
      });

      this.bot.sendMessage(chatId, `Unsubscribed from event ${eventId}`);
    });

    this.bot.onText(/\/addtogroup/, async (msg) => {
      if (msg.chat.type !== 'group' && msg.chat.type !== 'supergroup') {
        return this.bot.sendMessage(
          msg.chat.id,
          'This command can only be used in group chats.',
        );
      }

      this.bot.sendMessage(
        msg.chat.id,
        'Bot added! Send event IDs to subscribe.',
      );
    });

    this.bot.on('message', async (msg) => {
      if (msg.chat.type === 'group' || msg.chat.type === 'supergroup') {
        const eventId = msg.text?.trim();

        const event = await this.prisma.event.findUnique({
          where: { id: eventId },
        });

        if (!event) {
          return;
        }

        const userId = msg.from?.id.toString();

        if (!userId) {
          return;
        }

        await this.prisma.subscription.create({
          data: {
            userId,
            eventId: eventId!,
          },
        });

        this.bot.sendMessage(msg.chat.id, `Subscribed to event ${event.name}`);
      }
    });
  }
}
