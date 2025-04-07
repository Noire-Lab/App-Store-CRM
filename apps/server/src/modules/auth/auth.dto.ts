import { IsEmail, IsString, MaxLength, Matches, IsEnum } from 'class-validator';
import { RoleAccess, User } from 'prisma-package';

export class LoginDto {
  @IsString()
  @MaxLength(16)
  password: string;

  @IsEmail()
  email: string;
}

export class RegisterDto
  implements
    Omit<
      User,
      | 'id'
      | 'updatedAt'
      | 'createdAt'
      | 'chatId'
      | 'telegramUsername'
      | 'telegramChatId'
      | 'telegramLink'
      | 'telegramGroupIDs'
      | 'telegramUserId'
    >
{
  @IsString()
  name: string;

  @IsString()
  @MaxLength(16)
  password: string;

  @IsEmail()
  email: string;

  @IsEnum(RoleAccess)
  role: RoleAccess;
}

export class ChangePasswordUserDto {
  @IsString()
  oldPassword: string;
  @IsString()
  newPassword: string;
  @Matches('newPassword')
  @IsString()
  confirmPassword: string;
}
