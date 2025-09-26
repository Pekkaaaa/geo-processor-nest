import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AppConfigService } from '../common/config.service';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class GeoService {
  constructor(
    private readonly http: HttpService,
    private readonly cfg: AppConfigService,
  ) {}

  async health(): Promise<any> {
    const url = `${this.cfg.pyServiceUrl}/health`;
    const res = await firstValueFrom(this.http.get(url));
    return res.data;
  }

  async process(body: unknown): Promise<any> {
    const url = `${this.cfg.pyServiceUrl}/process`;
    const res = await firstValueFrom(
      this.http.post(url, body, {
        headers: { 'x-api-key': this.cfg.pyServiceApiKey },
      }),
    );
    return res.data;
  }
}
