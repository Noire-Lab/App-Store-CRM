import { TelegramBotCommandsMapToText } from './telegram.types';

export const commandRegex = (command: string): RegExp => {
  const escapedCommand = command.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^${escapedCommand}$`);
};

export const mapCommands = (commands: typeof TelegramBotCommandsMapToText) => {
  return Object.keys(commands)
    .map((command) => {
      return `${command}: ${commands[command]}`;
    })
    .join('\n');
};
