import { TelegramBotCommands } from './telegram.types';

export const commandRegex = (command: string, botUsername?: string) => {
  const escapedCommand = command.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^${escapedCommand}(@${botUsername})?$`, 'u');
};

export const mapCommands = (commands: typeof TelegramBotCommands) => {
  return Object.keys(commands).map(command => {
    return `${command}: ${commands[command]}`;
  }).join('\n');
};