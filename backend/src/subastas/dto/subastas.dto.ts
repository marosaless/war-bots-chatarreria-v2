import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CrearSubastaDto {
  @ApiProperty({ example: 'robot-001' })
  @IsString()
  @IsNotEmpty()
  robot_id: string;

  @ApiProperty({ example: 10 })
  @Type(() => Number)
  @IsNumber()
  @Min(0.01)
  precio_base: number;

  @ApiProperty({ example: 3600 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  duracion_segundos: number;
}

export class PujarSubastaDto {
  @ApiProperty({ example: 'subasta-001' })
  @IsString()
  @IsNotEmpty()
  subasta_id: string;

  @ApiProperty({ example: 'jugador-007' })
  @IsString()
  @IsNotEmpty()
  pujador_id: string;

  @ApiProperty({ example: 15 })
  @Type(() => Number)
  @IsNumber()
  @Min(0.01)
  monto_oferta: number;
}

export class CerrarSubastaDto {
  @ApiProperty({ example: 'subasta-001' })
  @IsString()
  @IsNotEmpty()
  subasta_id: string;
}
