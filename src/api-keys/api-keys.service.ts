import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
import { randomBytes } from 'crypto';

@Injectable()
export class ApiKeysService {
  constructor(private prisma: PrismaService) {}
  generateKey(): string {
    return randomBytes(32).toString('hex');
  }
  async create(name: string) {
    const key = this.generateKey();
    return this.prisma.apiKey.create({
      data: {
        name,
        key,
      },
    });
  }

  async findAll() {
    return this.prisma.apiKey.findMany();
  }
}
