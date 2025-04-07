import { Exclude } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import { $Enums, User } from 'prisma-package';

export class CreateUserDto
  implements Pick<User, 'email' | 'name' | 'password' | 'role'>
{
  @IsOptional()
  @IsString()
  name: string;

  @IsOptional()
  @IsEnum($Enums.RoleAccess)
  role: $Enums.RoleAccess;

  @IsOptional()
  @IsString()
  @MaxLength(16)
  password: string;

  @IsEmail()
  email: string;
}

export class UpdateUserDto implements User {
  telegramGroupIDs: string[];
  telegramChatId: string | null;
  telegramUsername: string | null;
  telegramLink: string | null;
  telegramUserId: string | null;
  
  id: string;
  name: string;
  email: string;
  password: string;
  role: $Enums.RoleAccess;
  createdAt: Date;
  updatedAt: Date;
}

export class CurrentUserDto implements User {
  name: string;
  id: string;
  email: string;
  role: $Enums.RoleAccess;
  createdAt: Date;
  updatedAt: Date;
  @Exclude()
  password: string;
  @Exclude()
  exp?: number | undefined;
  @Exclude()
  iat?: number | undefined;

  telegramChatId: string | null;
  telegramUsername: string | null;
  telegramLink: string | null;
  telegramGroupIDs: string[];
  telegramUserId: string | null;

  constructor(partial: Partial<User>) {
    Object.assign(this, partial);
  }
}

export class ChangeNameUserDto implements Pick<User, 'name'> {
  @IsString()
  name: string;
}
