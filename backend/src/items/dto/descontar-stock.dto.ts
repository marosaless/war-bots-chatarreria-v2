import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class DescontarStockDto {
  @ApiProperty({ example: 'item-001' })
  @IsString()
  @IsNotEmpty()
  item_id: string;

  @ApiProperty({ example: 'jugador-007' })
  @IsString()
  @IsNotEmpty()
  comprador_id: string;

  @ApiProperty({ example: 'tx-m1-123' })
  @IsString()
  @IsNotEmpty()
  transaccion_m1_id: string;
}

export class DescontarStockResponseDto {
  @ApiProperty({ example: 'item-001' })
  item_id: string;

  @ApiProperty({ example: 'RESERVADO_Y_RETIRADO' })
  estado: 'RESERVADO_Y_RETIRADO';
}
