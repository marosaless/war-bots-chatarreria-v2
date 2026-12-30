import { ApiProperty } from '@nestjs/swagger';

export class TasacionResponseDto {
  @ApiProperty({ example: 'item-001' })
  item_id: string;

  @ApiProperty({ example: 100 })
  precio_base: number;

  @ApiProperty({ example: 90 })
  porcentaje_descuento: number;

  @ApiProperty({ example: 10 })
  precio_remate: number;
}
