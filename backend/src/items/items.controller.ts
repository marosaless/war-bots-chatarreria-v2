import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import {
  DescontarStockDto,
  DescontarStockResponseDto,
} from './dto/descontar-stock.dto';
import { ListarItemsQueryDto } from './dto/listar-items-query.dto';
import { ItemsService } from './items.service';

@ApiTags('Inventario (Bloque 1)')
@Controller()
export class ItemsController {
  constructor(private readonly itemsService: ItemsService) {}

  @Get('items')
  @ApiOperation({
    summary: 'API 11 — Consulta de inventario de desecho',
    description:
      'Consumida por M1 para poblar la pestaña «Usados». Filtros opcionales: disponible y tipo.',
  })
  @ApiResponse({
    status: 200,
    description: '{ items: [{ id, nombre_item, hp_actual, precio_remate, imagen_url }] }',
  })
  listarItems(@Query() query: ListarItemsQueryDto) {
    return this.itemsService.listarItems(query);
  }

  @Post('descontar-stock')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({
    summary: 'API 13 — Remoción atómica de inventario vendido en M1',
    description:
      'Actualiza el estado atómicamente en MongoDB (DISPONIBLE -> RETIRADO) para evitar doble venta y registra el evento en historial_remates.',
  })
  @ApiResponse({ status: 200, type: DescontarStockResponseDto })
  @ApiResponse({ status: 404, description: 'Artículo no encontrado' })
  @ApiResponse({ status: 409, description: 'Artículo ya reservado o retirado' })
  descontarStock(
    @Body() dto: DescontarStockDto,
  ): Promise<DescontarStockResponseDto> {
    return this.itemsService.descontarStock(dto);
  }
}
