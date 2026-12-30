import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SubastaDocument = HydratedDocument<Subasta>;

export type SubastaEstado = 'ACTIVA' | 'CERRADA' | 'ADJUDICADA';
export const SUBASTA_ESTADOS: readonly SubastaEstado[] = ['ACTIVA', 'CERRADA', 'ADJUDICADA'];

/**
 * Colección `subastas` de chatarreria_db.
 * IMPORTANTE: `tiempo_restante` NO se persiste; se calcula dinámicamente en API 20.
 */
@Schema({ collection: 'subastas' })
export class Subasta {
  @Prop({ required: true, unique: true, trim: true, index: true })
  subasta_id: string;

  @Prop({ required: true, trim: true, index: true })
  item_id: string;

  @Prop({ required: true, trim: true, index: true })
  robot_id: string;

  @Prop({ required: true, min: 0 })
  precio_base: number;

  @Prop({ type: Number, min: 0 })
  oferta_lider?: number;

  @Prop({ trim: true })
  lider_id?: string;

  @Prop({ required: true, type: Date })
  fecha_inicio: Date;

  @Prop({ required: true, type: Date, index: true })
  fecha_cierre: Date;

  @Prop({ required: true, enum: SUBASTA_ESTADOS, default: 'ACTIVA', index: true })
  estado: SubastaEstado;
}

export const SubastaSchema = SchemaFactory.createForClass(Subasta);
SubastaSchema.index({ estado: 1, fecha_cierre: 1 });
