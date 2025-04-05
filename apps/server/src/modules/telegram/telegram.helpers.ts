import { TelegramBotCommands } from "./telegram.types";

export const commandRegex = (command: TelegramBotCommands) => {
  return new RegExp(`^${command.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'u');
};
