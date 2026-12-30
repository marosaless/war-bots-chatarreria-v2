import { HttpException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  M1EventoEmbargoPayload,
  M1EventoEmbargoResponse,
  M1TiendaClient,
} from '../interfaces/external-clients.interface';

@Injectable()
export class HttpM1TiendaClient implements M1TiendaClient {
  private readonly logger = new Logger(HttpM1TiendaClient.name);
  private readonly baseUrl: string;
  private readonly timeoutMs: number;

  constructor(private readonly config: ConfigService) {
    this.baseUrl = this.config
      .get<string>('M1_TIENDA_BASE_URL', 'http://localhost:3001')
      .replace(/\/$/, '');
    this.timeoutMs = Number(this.config.get<number>('HTTP_CLIENT_TIMEOUT_MS', 5000));
  }

  async notificarEmbargo(
    payload: M1EventoEmbargoPayload,
  ): Promise<M1EventoEmbargoResponse> {
    const url = `${this.baseUrl}/api/v1/tienda/eventos/embargo`;
    this.logger.log(`POST ${url}`);
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (!res.ok) {
      const body = await res.text();
      throw new HttpException(`M1 API 08 error (${res.status}): ${body}`, res.status);
    }
    return (await res.json()) as M1EventoEmbargoResponse;
  }
}
