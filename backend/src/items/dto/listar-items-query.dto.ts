import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsIn, IsOptional } from 'class-validator';
import { ITEM_TIPOS, ItemTipo } from '../schemas/item.schema';

export class ListarItemsQueryDto {
  @ApiPropertyOptional({
    type: Boolean,
    default: true,
    description: 'Filtro de disponibilidad (por defecto true)',
  })
  @IsOptional()
  @Transform(({ value }) => {
    if (value === undefined || value === null || value === '') return true;
    if (typeof value === 'boolean') return value;
    return String(value).toLowerCase() === 'true';
  })
  @IsBoolean()
  disponible?: boolean = true;

  @ApiPropertyOptional({
    enum: ITEM_TIPOS,
    description: 'Filtro por tipo (chasis, arma, escudo, robot)',
  })
  @IsOptional()
  @IsIn(ITEM_TIPOS)
  tipo?: ItemTipo;
}
