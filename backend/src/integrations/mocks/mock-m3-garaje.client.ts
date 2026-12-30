import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import {
  M3EmbargoPiezasPayload,
  M3EmbargoPiezasResponse,
  M3GarajeClient,
  M3InventarioPieza,
  M3InventarioResponse,
  M3InyectarInventarioPayload,
  M3InyectarInventarioResponse,
  M3PerfilResponse,
  M3SaldoPayload,
  M3SaldoResponse,
} from '../interfaces/external-clients.interface';

@Injectable()
export class MockM3GarajeClient implements M3GarajeClient {
  private readonly logger = new Logger(MockM3GarajeClient.name);

  private readonly perfiles = new Map<string, M3PerfilResponse>([
    ['jugador-007', { jugador_id: 'jugador-007', alias: 'NeoPilot', saldo: 1000, nivel: 3 }],
    ['jugador-sin-saldo', { jugador_id: 'jugador-sin-saldo', alias: 'ZeroPilot', saldo: 5, nivel: 1 }],
  ]);

  private readonly inventarios = new Map<string, M3InventarioResponse>([
    [
      'jugador-007',
      {
        robots: [],
        piezas_sueltas: [
          {
            pieza_instancia_id: 'pieza-002',
            sku: 'ARM-SIERRA-01',
            nombre_item: 'Sierra Hidráulica Usada',
            tipo: 'arma',
            fuerza_bono: 60,
            defensa_bono: 0,
            precio_lista: 100,
            hp_actual: 20,
            hp_max: 100,
            imagen_url: 'https://example.com/sierra.png',
          },
        ],
      },
    ],
  ]);

  async obtenerPerfil(jugadorId: string): Promise<M3PerfilResponse> {
    const perfil = this.perfiles.get(jugadorId) ?? {
      jugador_id: jugadorId,
      alias: `Pilot-${jugadorId}`,
      saldo: 1000,
      nivel: 1,
    };
    this.logger.log(`[MOCK M3 API 22] perfil ${jugadorId} -> saldo=${perfil.saldo}`);
    return { ...perfil };
  }

  async actualizarSaldo(
    jugadorId: string,
    payload: M3SaldoPayload,
  ): Promise<M3SaldoResponse> {
    const perfil =
      this.perfiles.get(jugadorId) ?? {
        jugador_id: jugadorId,
        alias: `Pilot-${jugadorId}`,
        saldo: 1000,
        nivel: 1,
      };
    const saldoAnterior = perfil.saldo;
    let nuevoSaldo = saldoAnterior;

    if (payload.operacion === 'DEBITO') {
      if (saldoAnterior < payload.monto) {
        this.logger.warn(
          `[MOCK M3 API 23] 409 Conflict saldo insuficiente jugador=${jugadorId} saldo=${saldoAnterior} monto=${payload.monto}`,
        );
        throw new ConflictException({
          statusCode: 409,
          error: 'Conflict',
          message: `Saldo insuficiente para ${jugadorId}: disponible ${saldoAnterior}, requerido ${payload.monto}`,
        });
      }
      nuevoSaldo = Number((saldoAnterior - payload.monto).toFixed(2));
    } else {
      nuevoSaldo = Number((saldoAnterior + payload.monto).toFixed(2));
    }

    perfil.saldo = nuevoSaldo;
    this.perfiles.set(jugadorId, perfil);
    this.logger.log(
      `[MOCK M3 API 23] ${payload.operacion} ${payload.monto} (${payload.concepto}) jugador=${jugadorId}: ${saldoAnterior} -> ${nuevoSaldo}`,
    );
    return {
      jugador_id: jugadorId,
      saldo_anterior: saldoAnterior,
      nuevo_saldo: nuevoSaldo,
    };
  }

  async obtenerInventario(jugadorId: string): Promise<M3InventarioResponse> {
    const inv = this.inventarios.get(jugadorId);
    if (!inv) {
      throw new NotFoundException(`Inventario no encontrado para ${jugadorId}`);
    }
    this.logger.log(`[MOCK M3 API 24] inventario ${jugadorId}`);
    return {
      robots: [...inv.robots],
      piezas_sueltas: inv.piezas_sueltas.map((p) => ({ ...p })),
    };
  }

  async inyectarInventario(
    jugadorId: string,
    payload: M3InyectarInventarioPayload,
  ): Promise<M3InyectarInventarioResponse> {
    const inv = this.inventarios.get(jugadorId) ?? { robots: [], piezas_sueltas: [] };
    const piezaId = `pza-m2-${Date.now()}`;
    const nuevaPieza: M3InventarioPieza = {
      pieza_instancia_id: piezaId,
      sku: payload.pieza_payload.sku,
      nombre_item: payload.pieza_payload.nombre_item,
      tipo: payload.pieza_payload.tipo,
      fuerza_bono: payload.pieza_payload.fuerza_bono,
      defensa_bono: payload.pieza_payload.defensa_bono,
      precio_lista: payload.pieza_payload.precio_lista,
      hp_actual: payload.pieza_payload.hp_actual,
      hp_max: 100,
      imagen_url: payload.pieza_payload.imagen_url,
    };
    inv.piezas_sueltas.push(nuevaPieza);
    this.inventarios.set(jugadorId, inv);

    const robotId =
      payload.pieza_payload.tipo === 'chasis' ? `robot-m3-${Date.now()}` : undefined;
    this.logger.log(
      `[MOCK M3 API 25] inyectado ${piezaId} (hp_actual=${payload.pieza_payload.hp_actual}, origen=${payload.pieza_payload.origen}) en ${jugadorId}`,
    );
    return {
      pieza_instancia_id: piezaId,
      ...(robotId ? { robot_id: robotId } : {}),
      asignada: true,
    };
  }

  async embargarPiezas(
    jugadorId: string,
    payload: M3EmbargoPiezasPayload,
  ): Promise<M3EmbargoPiezasResponse> {
    const inv = this.inventarios.get(jugadorId) ?? { robots: [], piezas_sueltas: [] };
    const ids = new Set(payload.piezas_confiscadas_ids);
    const removidas: string[] = [];
    inv.piezas_sueltas = inv.piezas_sueltas.filter((p) => {
      if (ids.has(p.pieza_instancia_id)) {
        removidas.push(p.pieza_instancia_id);
        return false;
      }
      return true;
    });
    this.inventarios.set(jugadorId, inv);
    this.logger.log(
      `[MOCK M3 API 26] embargo-piezas motivo=${payload.motivo} jugador=${jugadorId} removidas=[${removidas.join(',')}]`,
    );
    return { removidas, inventario_actualizado: true };
  }
}
