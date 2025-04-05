import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJSONDataDto, UpdateJSONDataDto } from './jsondata.dto';

@Injectable()
export class JSONDataService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.jsonData.findMany({});
  }

  async find(id: string) {
    return this.prisma.jsonData.findUnique({
      where: { id },
    });
  }

  async create(data: CreateJSONDataDto) {
    return this.prisma.jsonData.create({
      data,
    });
  }

  async update(id: string, data: UpdateJSONDataDto) {
    return this.prisma.jsonData.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    const jsondata = await this.prisma.jsonData.findUnique({
      where: { id },
    });

    if (!jsondata) {
      return null;
    }

    return this.prisma.jsonData.delete({
      where: { id },
    });
  }
}
