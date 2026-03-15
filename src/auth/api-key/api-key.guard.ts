import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../database/prisma.service.js';
import * as bcrypt from 'bcrypt';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['x-api-key'];
    if (!apiKey) {
      throw new UnauthorizedException('Api Key Missing');
    }

    const keys = await this.prisma.apiKey.findMany({
      where: { active: true },
    });
    for (const key of keys) {
      const match = await bcrypt.compare(apiKey, key.hash);
      if (match) {
        request.apiKey = key;
        return true;
      }
    }
    throw new UnauthorizedException('Invalid Api Key');
  }
}
