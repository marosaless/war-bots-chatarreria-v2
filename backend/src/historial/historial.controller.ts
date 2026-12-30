import { Controller, Get, NotImplementedException, Query } from '@nestjs/common';
import { ApiOperation, ApiPropertyOptional, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';

export class ListarHistorialQueryDto {
  @ApiPropertyOptional({ default: 20, minimum: 1, maximum: 100 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limite?: number = 20;
}

@ApiTags('Historial y Auditoría (Bloque 3)')
@Controller()
export class HistorialController {
  @Get('historial-remates')
  @ApiOperation({
    summary: 'API 18 — [STUB Bloque 3] Registro histórico de reciclaje',
  })
  @ApiResponse({
    status: 200,
    description: '{ remates: [{ item_id, fecha, precio_final, comprador_id }] }',
  })
  @ApiResponse({ status: 501, description: 'Pendiente de implementación (Bloque 3)' })
  listarHistorial(@Query() _query: ListarHistorialQueryDto) {
    // TODO [Bloque 3]:
    // 1. Consultar `historial_remates` ordenado por `fecha` DESC con `.limit(limite)`.
    // 2. Retornar { remates: [...] }.
    throw new NotImplementedException(
      'API 18 (GET /api/v1/chatarreria/historial-remates) pendiente — Bloque 3.',
    );
  }
}
