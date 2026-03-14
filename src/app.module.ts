import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './database/prisma.module.js';
import { ApiKeysModule } from './api-keys/api-keys.module.js';

@Module({
  imports: [PrismaModule, ApiKeysModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
