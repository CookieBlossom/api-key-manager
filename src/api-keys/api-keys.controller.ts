import {
  Controller,
  Post,
  Body,
  Get,
  UseGuards,
  Patch,
  Param,
} from '@nestjs/common';
import { ApiKeysService } from './api-keys.service.js';
import { ApiKeyGuard } from '../auth/api-key/api-key.guard.js';
import { CreateApiKeyDto } from './dto/create-api-key.dto.js';

@Controller('api-keys')
export class ApiKeysController {
  constructor(private service: ApiKeysService) {}

  @Post()
  create(@Body() dto: CreateApiKeyDto) {
    return this.service.create(dto.name);
  }

  @Get()
  @UseGuards(ApiKeyGuard)
  findAll() {
    return this.service.findAll();
  }
  @Patch(':id/revoke')
  revoke(@Param('id') id: string) {
    return this.service.revoke(id);
  }
}
