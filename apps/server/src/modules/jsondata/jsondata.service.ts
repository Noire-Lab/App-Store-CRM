import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateJSONDataDto, UpdateJSONDataDto } from './jsondata.dto';

@Injectable()
export class JSONDataService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.jSONData.findMany({});
  }

  async findOne(id: string) {
    return this.prisma.jSONData.findUnique({
      where: { id },
    });
  }

  async create(data: CreateJSONDataDto) {
    return this.prisma.jSONData.create({
      data,
    });
  }

  async update(id: string, data: UpdateJSONDataDto) {
    return this.prisma.jSONData.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    const jsondata = await this.prisma.jSONData.findUnique({
      where: { id },
    });

    if (!jsondata) {
      return null;
    }

    return this.prisma.jSONData.delete({
      where: { id },
    });
  }
}
