import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from 'prisma-package';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './users.dto';

@Injectable()
export class UserService {
  constructor(private readonly _prisma: PrismaService) {}

  async get() {
    return this._prisma.user.findMany();
  }

  async getOne(id: string) {
    const user = await this._prisma.user.findUnique({ where: { id } });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async create(data: CreateUserDto) {
    return this._prisma.user.create({ data });
  }

  async update(id: string, data: Partial<User>) {
    return this._prisma.user.update({ where: { id }, data });
  }

  async remove(id: string) {
    await this._prisma.user.delete({ where: { id } });
  }
}
