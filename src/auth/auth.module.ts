import { Module } from '@nestjs/common';
import { PrismaModule } from '../database/prisma.module.js';
import { ApiKeyGuard } from './api-key/api-key.guard.js';

@Module({
  imports: [PrismaModule],
  providers: [ApiKeyGuard],
  exports: [ApiKeyGuard],
})
export class AuthModule {}
