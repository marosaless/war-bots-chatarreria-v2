import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  NotImplementedException,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ChatarraExpressDto, RecepcionDesechoDto } from './dto/embargos.dto';

@ApiTags('Embargos y Chatarra Express (Bloques 2 y 3)')
@Controller()
export class EmbargosController {
  @Post('recepcion-desecho')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'API 12 — [STUB Bloque 2] Recepción de embargos por daño (HP < 25%)',
    description:
      'Recibe confiscaciones de M4 tras KO o HP < 25%, tasa cada ítem y notifica a M1 POST /api/v1/tienda/eventos/embargo (API 08).',
  })
  @ApiResponse({
    status: 201,
    description: '{ recepcion_id, estado: "TASADO" }',
  })
  @ApiResponse({ status: 501, description: 'Pendiente de implementación (Bloque 2)' })
  recepcionDesecho(@Body() _dto: RecepcionDesechoDto) {
    // TODO [Bloque 2]:
    // 1. Validar que hp_restante < 25 (exactamente 25 NO activa embargo).
    // 2. Tasar cada pieza con TasacionService.calcularPrecioRemate (sin tope 80%).
    // 3. Persistir en `items` (estado: 'DISPONIBLE') y auditar en `historial_remates`.
    // 4. Notificar a M1 vía M1_TIENDA_CLIENT.notificarEmbargo (API 08).
    // 5. Retornar { recepcion_id, estado: 'TASADO' }.
    throw new NotImplementedException(
      'API 12 (POST /api/v1/chatarreria/recepcion-desecho) pendiente — Bloque 2.',
    );
  }

  @Post('chatarra-express')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'API 19 — [STUB Bloque 3] Venta directa de piezas usadas (flujo de 5 pasos)',
    description:
      '1) GET M3 /inventario, 2) verificar pertenencia y leer precio_lista/hp_actual, 3) tasar, 4) POST M3 /embargo-piezas (VENTA_EXPRESS) + insertar en items, 5) PUT M3 /saldo (CREDITO).',
  })
  @ApiResponse({
    status: 200,
    description: '{ monto_pagado, nuevo_saldo_m3 }',
  })
  @ApiResponse({ status: 501, description: 'Pendiente de implementación (Bloque 3)' })
  chatarraExpress(@Body() _dto: ChatarraExpressDto) {
    // TODO [Bloque 3] — Flujo obligatorio de 5 pasos:
    // Paso 1: Consultar M3 GET /api/v1/jugadores/:id/inventario (API 24).
    // Paso 2: Verificar que pieza_id pertenece al jugador y obtener precio_lista y hp_actual.
    // Paso 3: Calcular monto_pagado con TasacionService.calcularPrecioRemate.
    // Paso 4: Retirar la pieza en M3 POST /api/v1/jugadores/:id/embargo-piezas (motivo: 'VENTA_EXPRESS', API 26)
    //         y registrarla en `items` (estado: 'DISPONIBLE') + `historial_remates`.
    // Paso 5: Abonar monto_pagado en M3 PUT /api/v1/jugadores/:id/saldo (operacion: 'CREDITO', API 23)
    //         y retornar { monto_pagado, nuevo_saldo_m3 }.
    // Considerar compensación si el paso 5 falla tras retirar la pieza.
    throw new NotImplementedException(
      'API 19 (POST /api/v1/chatarreria/chatarra-express) pendiente — Bloque 3.',
    );
  }
}
