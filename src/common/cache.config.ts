import { CacheModuleAsyncOptions } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';

export const cacheAsyncOptions: CacheModuleAsyncOptions = {
  isGlobal: true,
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: async (config: ConfigService) => {
    const ttl = Number(config.get('CACHE_TTL', 60));
    // Caché in-memory por defecto (sin Redis)
    return {
      ttl, // segundos
      isGlobal: true,
    };
  },
};