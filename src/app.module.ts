import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { CacheModule } from '@nestjs/cache-manager';

import { cacheAsyncOptions } from './common/cache.config';
import { AppConfigService } from './common/config.service';
import { AllExceptionsFilter } from './common/http-exception.filter';

import { GeoController } from './geo/geo.controller';
import { GeoService } from './geo/geo.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CacheModule.registerAsync(cacheAsyncOptions),
    HttpModule.register({ timeout: 5000 }),
  ],
  controllers: [GeoController],
  providers: [
    AppConfigService,
    GeoService,
    { provide: APP_FILTER, useClass: AllExceptionsFilter },
  ],
})
export class AppModule {}
