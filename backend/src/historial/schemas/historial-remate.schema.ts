import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type HistorialRemateDocument = HydratedDocument<HistorialRemate>;

/**
 * Colección `historial_remates` de chatarreria_db.
 */
@Schema({ collection: 'historial_remates' })
export class HistorialRemate {
  @Prop({ required: true, trim: true, index: true })
  item_id: string;

  @Prop({ required: true, trim: true, index: true })
  tipo_evento: string;

  @Prop({ required: true, type: Date, default: () => new Date(), index: true })
  fecha: Date;

  @Prop({ type: Number, min: 0 })
  precio_final?: number;

  @Prop({ trim: true })
  comprador_id?: string;

  @Prop({ trim: true })
  subasta_id?: string;

  @Prop({ trim: true })
  transaccion_m1_id?: string;

  @Prop({ trim: true })
  combate_id?: string;
}

export const HistorialRemateSchema = SchemaFactory.createForClass(HistorialRemate);
HistorialRemateSchema.index({ tipo_evento: 1, fecha: -1 });
