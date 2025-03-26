import { CounterNames } from '@crm/shared';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AppStatus } from 'prisma-package';

@Injectable()
export class AppService {
  constructor(private prisma: PrismaService) {}

  async find(name: CounterNames<AppStatus>) {
    return this.prisma.counter.findUnique({
      where: { name },
    });
  }

  async findMany(names: CounterNames<AppStatus>[]) {
    return this.prisma.counter.findMany({
      where: { name: { in: names } },
    });
  }

  async upsertCounter(
    name: AppStatus | 'APPS' | 'ACCOUNTS',
    type: 'increment' | 'decrement' = 'increment',
    by: number = 1,
  ) {
    const countUpdate: any = {};
    if (type === 'decrement') {
      countUpdate.decrement = by;
    }
    if (type === 'increment') {
      countUpdate.increment = by;
    }
    return this.prisma.counter.upsert({
      where: { name },
      update: { count: countUpdate },
      create: { name, count: by },
    });
  }
}
