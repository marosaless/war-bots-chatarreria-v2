import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  NotImplementedException,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  CerrarSubastaDto,
  CrearSubastaDto,
  PujarSubastaDto,
} from './dto/subastas.dto';

@ApiTags('Subastas (Bloques 2 y 3)')
@Controller()
export class SubastasController {
  @Post('subasta/crear')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({
    summary: 'API 14 — [STUB Bloque 2] Apertura de subasta pública',
  })
  @ApiResponse({ status: 201, description: '{ subasta_id, fecha_cierre }' })
  @ApiResponse({ status: 501, description: 'Pendiente de implementación (Bloque 2)' })
  crearSubasta(@Body() _dto: CrearSubastaDto) {
    // TODO [Bloque 2]:
    // 1. Verificar que el robot exista en `items` en estado DISPONIBLE.
    // 2. Marcar el item como RESERVADO atómicamente y crear documento en `subastas` (sin persistir tiempo_restante).
    // 3. Retornar { subasta_id, fecha_cierre }.
    throw new NotImplementedException(
      'API 14 (POST /api/v1/chatarreria/subasta/crear) pendiente — Bloque 2.',
    );
  }

  @Post('subasta/pujar')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'API 15 — [STUB Bloque 2] Registro de oferta o puja',
  })
  @ApiResponse({ status: 200, description: '{ subasta_id, oferta_actual, lider_id }' })
  @ApiResponse({ status: 501, description: 'Pendiente de implementación (Bloque 2)' })
  pujar(@Body() _dto: PujarSubastaDto) {
    // TODO [Bloque 2]:
    // 1. Validar saldo del pujador con M3 GET /api/v1/jugadores/:id/perfil (API 22).
    // 2. Actualizar oferta_lider y lider_id ATÓMICAMENTE verificando estado='ACTIVA',
    //    fecha_cierre > ahora, y monto_oferta > oferta_lider (o >= precio_base si es la primera).
    // 3. Registrar documento en `pujas`.
    // 4. Retornar { subasta_id, oferta_actual, lider_id }.
    throw new NotImplementedException(
      'API 15 (POST /api/v1/chatarreria/subasta/pujar) pendiente — Bloque 2.',
    );
  }

  @Post('subasta/cerrar')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'API 16 — [STUB Bloque 2] Cierre y adjudicación de subasta (con fallback 409)',
  })
  @ApiResponse({
    status: 200,
    description: '{ ganador_id, monto_final, robot_transferido }',
  })
  @ApiResponse({ status: 501, description: 'Pendiente de implementación (Bloque 2)' })
  cerrarSubasta(@Body() _dto: CerrarSubastaDto) {
    // TODO [Bloque 2]:
    // 1. Bloquear transición atómica de subasta (estado='ACTIVA' -> 'CERRADA').
    // 2. Ordenar pujas por monto_oferta DESC, creado_en ASC.
    // 3. Intentar debitar al líder en M3 PUT /api/v1/jugadores/:id/saldo (API 23).
    // 4. Fallback por 409 Conflict (saldo insuficiente): intentar con el siguiente pujador válido.
    //    Si ninguno tiene saldo, marcar subasta como CERRADA sin adjudicación y devolver el ítem a DISPONIBLE.
    // 5. Si el débito tiene éxito: llamar M3 POST /api/v1/jugadores/:id/inventario (API 25) con
    //    origen='CHATARRERIA', hp_actual=50, tipo='chasis' (+ piezas_adjuntas si conserva accesorios).
    // 6. Marcar subasta='ADJUDICADA', item='RETIRADO', auditar en `historial_remates`.
    // 7. Retornar { ganador_id, monto_final, robot_transferido: true }.
    throw new NotImplementedException(
      'API 16 (POST /api/v1/chatarreria/subasta/cerrar) pendiente — Bloque 2.',
    );
  }

  @Get('subastas/activas')
  @ApiOperation({
    summary: 'API 20 — [STUB Bloque 3] Feed de subastas en vivo',
  })
  @ApiResponse({
    status: 200,
    description: '{ subastas: [{ subasta_id, robot_id, oferta_lider, tiempo_restante }] }',
  })
  @ApiResponse({ status: 501, description: 'Pendiente de implementación (Bloque 3)' })
  listarSubastasActivas() {
    // TODO [Bloque 3]:
    // 1. Consultar `subastas` con estado='ACTIVA' y fecha_cierre > now.
    // 2. Calcular `tiempo_restante` = Math.max(0, Math.floor((fecha_cierre.getTime() - Date.now()) / 1000)).
    //    Recordar: `tiempo_restante` NO se persiste en MongoDB.
    // 3. Retornar { subastas }.
    throw new NotImplementedException(
      'API 20 (GET /api/v1/chatarreria/subastas/activas) pendiente — Bloque 3.',
    );
  }
}
