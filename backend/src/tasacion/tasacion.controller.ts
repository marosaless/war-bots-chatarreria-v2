import { Controller, Get, Param } from '@nestjs/common';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { TasacionResponseDto } from './dto/tasacion-response.dto';
import { TasacionService } from './tasacion.service';

@ApiTags('Tasación (Bloque 1)')
@Controller('tasacion')
export class TasacionController {
  constructor(private readonly tasacionService: TasacionService) {}

  @Get(':item_id')
  @ApiOperation({
    summary: 'API 17 — Algoritmo de tasación de desgaste',
    description:
      'Calcula precio_remate = round(precio_lista * 0.5 * (hp_actual / hp_max), 2) sin tope del 80%.',
  })
  @ApiParam({ name: 'item_id', example: 'item-001' })
  @ApiResponse({ status: 200, type: TasacionResponseDto })
  @ApiResponse({ status: 400, description: 'hp_max <= 0 o hp_actual < 0' })
  @ApiResponse({ status: 404, description: 'Artículo no encontrado' })
  obtenerTasacion(@Param('item_id') itemId: string): Promise<TasacionResponseDto> {
    return this.tasacionService.tasarPorItemId(itemId);
  }
}
