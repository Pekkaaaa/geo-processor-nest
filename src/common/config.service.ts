import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppConfigService {
  constructor(private readonly config: ConfigService) {}

  get pyServiceUrl(): string {
    return this.config.get<string>('PY_SERVICE_URL', 'http://localhost:8000');
  }

  get pyServiceApiKey(): string {
    return this.config.get<string>('PY_SERVICE_API_KEY', 'dev-key');
  }

  get cacheTtl(): number {
    return Number(this.config.get<number>('CACHE_TTL', 60));
  }
}
