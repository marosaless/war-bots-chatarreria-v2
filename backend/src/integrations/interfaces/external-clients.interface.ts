export const M1_TIENDA_CLIENT = Symbol('M1_TIENDA_CLIENT');
export const M3_GARAJE_CLIENT = Symbol('M3_GARAJE_CLIENT');

// ===================== M1 TIENDA (API 08) =====================

export interface M1EventoEmbargoPayload {
  evento: 'ITEM_EMBARGADO';
  item_id: string;
  hp_restante: number;
  precio_remate?: number;
}

export interface M1EventoEmbargoResponse {
  recibido: boolean;
  catalogo_actualizado: boolean;
}

export interface M1TiendaClient {
  /** API 08: POST /api/v1/tienda/eventos/embargo */
  notificarEmbargo(
    payload: M1EventoEmbargoPayload,
  ): Promise<M1EventoEmbargoResponse>;
}

// ===================== M3 GARAJE Y BILLETERA (APIs 22–26) =====================

export interface M3PerfilResponse {
  jugador_id: string;
  alias: string;
  saldo: number;
  nivel: number;
}

export interface M3SaldoPayload {
  monto: number;
  operacion: 'DEBITO' | 'CREDITO';
  concepto: string;
  referencia_operacion?: string;
}

export interface M3SaldoResponse {
  jugador_id: string;
  saldo_anterior: number;
  nuevo_saldo: number;
}

export interface M3InventarioPieza {
  pieza_instancia_id: string;
  sku?: string;
  nombre_item: string;
  tipo: 'chasis' | 'arma' | 'escudo' | 'robot';
  fuerza_bono?: number;
  defensa_bono?: number;
  precio_lista: number;
  hp_actual: number;
  hp_max?: number;
  imagen_url?: string;
}

export interface M3InventarioResponse {
  robots: Record<string, unknown>[];
  piezas_sueltas: M3InventarioPieza[];
}

export interface M3InyectarInventarioPayload {
  pieza_payload: {
    sku?: string;
    nombre_item: string;
    tipo: 'chasis' | 'arma' | 'escudo';
    fuerza_bono?: number;
    defensa_bono?: number;
    precio_lista: number;
    imagen_url?: string;
    origen: 'CHATARRERIA';
    hp_actual: 50;
    piezas_adjuntas?: Record<string, unknown>[];
  };
}

export interface M3InyectarInventarioResponse {
  pieza_instancia_id: string;
  robot_id?: string;
  asignada: boolean;
}

export interface M3EmbargoPiezasPayload {
  piezas_confiscadas_ids: string[];
  motivo: 'EMBARGO' | 'DEVOLUCION' | 'VENTA_EXPRESS';
}

export interface M3EmbargoPiezasResponse {
  removidas: string[];
  inventario_actualizado: boolean;
}

export interface M3GarajeClient {
  /** API 22: GET /api/v1/jugadores/:id/perfil */
  obtenerPerfil(jugadorId: string): Promise<M3PerfilResponse>;
  /** API 23: PUT /api/v1/jugadores/:id/saldo (lanza 409 si no hay saldo suficiente) */
  actualizarSaldo(
    jugadorId: string,
    payload: M3SaldoPayload,
  ): Promise<M3SaldoResponse>;
  /** API 24: GET /api/v1/jugadores/:id/inventario */
  obtenerInventario(jugadorId: string): Promise<M3InventarioResponse>;
  /** API 25: POST /api/v1/jugadores/:id/inventario */
  inyectarInventario(
    jugadorId: string,
    payload: M3InyectarInventarioPayload,
  ): Promise<M3InyectarInventarioResponse>;
  /** API 26: POST /api/v1/jugadores/:id/embargo-piezas */
  embargarPiezas(
    jugadorId: string,
    payload: M3EmbargoPiezasPayload,
  ): Promise<M3EmbargoPiezasResponse>;
}
