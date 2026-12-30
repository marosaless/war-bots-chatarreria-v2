import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type PujaDocument = HydratedDocument<Puja>;

/**
 * Colección `pujas` de chatarreria_db.
 */
@Schema({ collection: 'pujas' })
export class Puja {
  @Prop({ required: true, trim: true, index: true })
  subasta_id: string;

  @Prop({ required: true, trim: true, index: true })
  pujador_id: string;

  @Prop({ required: true, min: 0.01 })
  monto_oferta: number;

  @Prop({ required: true, type: Date, default: () => new Date() })
  creado_en: Date;
}

export const PujaSchema = SchemaFactory.createForClass(Puja);
PujaSchema.index({ subasta_id: 1, monto_oferta: -1, creado_en: 1 });
