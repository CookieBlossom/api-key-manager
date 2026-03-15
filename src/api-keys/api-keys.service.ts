import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/prisma.service.js';
import { randomBytes } from 'crypto';
import * as bcrypt from 'bcrypt';
@Injectable()
export class ApiKeysService {
  constructor(private prisma: PrismaService) {}
  generateKey(): string {
    return `sk_live_${randomBytes(24).toString('hex')}`;
  }
  async create(name: string) {
    const apiKey = this.generateKey();
    const hash = await bcrypt.hash(apiKey, 10);

    await this.prisma.apiKey.create({
      data: {
        name,
        hash,
      },
    });
    return {
      key: apiKey,
    };
  }

  async findAll() {
    return this.prisma.apiKey.findMany();
  }

  async revoke(id: string) {
    return this.prisma.apiKey.update({
      where: { id },
      data: { active: false },
    });
  }
}
