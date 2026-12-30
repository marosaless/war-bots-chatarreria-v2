import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsArray,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';
import { ITEM_TIPOS, ItemTipo } from '../../items/schemas/item.schema';

export class PiezaEmbargadaDto {
  @ApiProperty({ example: 'pza_001' })
  @IsString()
  @IsNotEmpty()
  pieza_instancia_id: string;

  @ApiPropertyOptional({ example: 'ARM-LASER-01' })
  @IsOptional()
  @IsString()
  sku?: string;

  @ApiProperty({ example: 'Láser Plasma X' })
  @IsString()
  @IsNotEmpty()
  nombre_item: string;

  @ApiProperty({ enum: ITEM_TIPOS, example: 'arma' })
  @IsIn(ITEM_TIPOS)
  tipo: ItemTipo;

  @ApiProperty({ example: 100 })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  precio_lista: number;

  @ApiPropertyOptional({ example: 10 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  fuerza_bono?: number;

  @ApiPropertyOptional({ example: 0 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  defensa_bono?: number;

  @ApiProperty({ example: 20 })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  hp_restante: number;

  @ApiProperty({ example: 100 })
  @Type(() => Number)
  @IsNumber()
  @Min(0.01)
  hp_max: number;

  @ApiPropertyOptional({ example: 'https://ejemplo.test/piezas/laser-01.png' })
  @IsOptional()
  @IsString()
  imagen_url?: string;
}

export class RecepcionDesechoDto {
  @ApiProperty({ example: 'robot-001' })
  @IsString()
  @IsNotEmpty()
  robot_id: string;

  @ApiPropertyOptional({ example: 'cmb_001' })
  @IsOptional()
  @IsString()
  combate_id?: string;

  @ApiPropertyOptional({ example: 'jug_202' })
  @IsOptional()
  @IsString()
  jugador_anterior_id?: string;

  @ApiProperty({ type: [PiezaEmbargadaDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PiezaEmbargadaDto)
  piezas_embargadas: PiezaEmbargadaDto[];

  @ApiProperty({ example: 20, description: 'HP restante del robot/chasis (< 25)' })
  @Type(() => Number)
  @IsNumber()
  @Min(0)
  hp_restante: number;
}

export class ChatarraExpressDto {
  @ApiProperty({ example: 'jugador-007' })
  @IsString()
  @IsNotEmpty()
  jugador_id: string;

  @ApiProperty({ example: 'pieza-002' })
  @IsString()
  @IsNotEmpty()
  pieza_id: string;
}
