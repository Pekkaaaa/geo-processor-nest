import { Body, Controller, Get, HttpCode, HttpStatus, Post, UsePipes, ValidationPipe, UseInterceptors } from '@nestjs/common';
import { CacheInterceptor, CacheKey, CacheTTL } from '@nestjs/cache-manager';
import { GeoService } from './geo.service';
import { ProcessRequestDto } from './dto/process.dto';
import * as crypto from 'crypto';

function bodyHash(body: any): string {
  return crypto.createHash('sha256').update(JSON.stringify(body)).digest('hex');
}

@Controller()
@UseInterceptors(CacheInterceptor)
export class GeoController {
  constructor(private readonly svc: GeoService) {}

  @Get('health')
  @HttpCode(HttpStatus.OK)
  async health() {
    return this.svc.health();
  }

  @Post('process')
  @HttpCode(HttpStatus.OK)
  @UsePipes(new ValidationPipe({ whitelist: true, transform: true }))
  @CacheTTL(60)
  async process(@Body() body: ProcessRequestDto) {
    // CacheKey dinámico por contenido
    (CacheKey as any)(`process:${bodyHash(body)}`)(GeoController.prototype, 'process', Object.getOwnPropertyDescriptor(GeoController.prototype, 'process')!);
    return this.svc.process(body);
  }
}
