import { Injectable, Logger } from '@nestjs/common';
import {
  M1EventoEmbargoPayload,
  M1EventoEmbargoResponse,
  M1TiendaClient,
} from '../interfaces/external-clients.interface';

@Injectable()
export class MockM1TiendaClient implements M1TiendaClient {
  private readonly logger = new Logger(MockM1TiendaClient.name);

  async notificarEmbargo(
    payload: M1EventoEmbargoPayload,
  ): Promise<M1EventoEmbargoResponse> {
    this.logger.log(
      `[MOCK M1 API 08] evento=${payload.evento} item_id=${payload.item_id} hp_restante=${payload.hp_restante} precio_remate=${payload.precio_remate ?? 'N/A'}`,
    );
    return {
      recibido: true,
      catalogo_actualizado: true,
    };
  }
}
