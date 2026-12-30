import { HttpException, Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  M3EmbargoPiezasPayload,
  M3EmbargoPiezasResponse,
  M3GarajeClient,
  M3InventarioResponse,
  M3InyectarInventarioPayload,
  M3InyectarInventarioResponse,
  M3PerfilResponse,
  M3SaldoPayload,
  M3SaldoResponse,
} from '../interfaces/external-clients.interface';

@Injectable()
export class HttpM3GarajeClient implements M3GarajeClient {
  private readonly logger = new Logger(HttpM3GarajeClient.name);
  private readonly baseUrl: string;
  private readonly timeoutMs: number;

  constructor(private readonly config: ConfigService) {
    this.baseUrl = this.config
      .get<string>('M3_GARAJE_BASE_URL', 'http://localhost:3003')
      .replace(/\/$/, '');
    this.timeoutMs = Number(this.config.get<number>('HTTP_CLIENT_TIMEOUT_MS', 5000));
  }

  private async request<T>(method: string, path: string, body?: unknown): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    this.logger.log(`${method} ${url}`);
    const res = await fetch(url, {
      method,
      headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (!res.ok) {
      const text = await res.text();
      throw new HttpException(`M3 error (${res.status}) on ${path}: ${text}`, res.status);
    }
    return (await res.json()) as T;
  }

  obtenerPerfil(jugadorId: string): Promise<M3PerfilResponse> {
    return this.request<M3PerfilResponse>('GET', `/api/v1/jugadores/${encodeURIComponent(jugadorId)}/perfil`);
  }

  actualizarSaldo(
    jugadorId: string,
    payload: M3SaldoPayload,
  ): Promise<M3SaldoResponse> {
    return this.request<M3SaldoResponse>(
      'PUT',
      `/api/v1/jugadores/${encodeURIComponent(jugadorId)}/saldo`,
      payload,
    );
  }

  obtenerInventario(jugadorId: string): Promise<M3InventarioResponse> {
    return this.request<M3InventarioResponse>(
      'GET',
      `/api/v1/jugadores/${encodeURIComponent(jugadorId)}/inventario`,
    );
  }

  inyectarInventario(
    jugadorId: string,
    payload: M3InyectarInventarioPayload,
  ): Promise<M3InyectarInventarioResponse> {
    return this.request<M3InyectarInventarioResponse>(
      'POST',
      `/api/v1/jugadores/${encodeURIComponent(jugadorId)}/inventario`,
      payload,
    );
  }

  embargarPiezas(
    jugadorId: string,
    payload: M3EmbargoPiezasPayload,
  ): Promise<M3EmbargoPiezasResponse> {
    return this.request<M3EmbargoPiezasResponse>(
      'POST',
      `/api/v1/jugadores/${encodeURIComponent(jugadorId)}/embargo-piezas`,
      payload,
    );
  }
}
