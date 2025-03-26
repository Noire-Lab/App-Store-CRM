import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateDomainDto } from './domain.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DomainService {
  constructor(private readonly prisma: PrismaService) {}
  async findAll() {
    return this.prisma.domain.findMany();
  }
  async create(dto: CreateDomainDto) {
    const domain = await this.prisma.domain.findFirst({
      where: dto,
    });

    if (domain) {
      throw new BadRequestException('Domain exist.');
    }

    return this.prisma.domain.create({ data: dto });
  }
}
