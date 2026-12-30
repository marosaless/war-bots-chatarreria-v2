import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ItemDocument = HydratedDocument<Item>;

export type ItemTipo = 'chasis' | 'arma' | 'escudo' | 'robot';
export const ITEM_TIPOS: readonly ItemTipo[] = ['chasis', 'arma', 'escudo', 'robot'];

export type ItemEstado = 'DISPONIBLE' | 'RESERVADO' | 'RETIRADO';
export const ITEM_ESTADOS: readonly ItemEstado[] = ['DISPONIBLE', 'RESERVADO', 'RETIRADO'];

/**
 * Colección `items` de chatarreria_db.
 * Respeta literalmente los campos de guia-tecnica-chatarreria-15773-v2.pdf.
 * Los IDs externos se almacenan como String (nunca FK entre bases independientes).
 */
@Schema({
  collection: 'items',
  timestamps: { createdAt: 'creado_en', updatedAt: 'actualizado_en' },
})
export class Item {
  @Prop({ required: true, unique: true, trim: true, index: true })
  instancia_id: string;

  @Prop({ trim: true })
  sku?: string;

  @Prop({ trim: true })
  robot_origen_id?: string;

  @Prop({ trim: true })
  jugador_anterior_id?: string;

  @Prop({ required: true, trim: true })
  nombre_item: string;

  @Prop({ required: true, enum: ITEM_TIPOS, index: true })
  tipo: ItemTipo;

  @Prop({ type: Number })
  fuerza_bono?: number;

  @Prop({ type: Number })
  defensa_bono?: number;

  @Prop({ trim: true })
  imagen_url?: string;

  @Prop({ required: true, min: 0 })
  precio_lista: number;

  @Prop({ required: true, min: 0 })
  precio_remate: number;

  @Prop({ required: true, min: 0 })
  hp_actual: number;

  @Prop({ required: true, min: 0.01 })
  hp_max: number;

  @Prop({ required: true, enum: ITEM_ESTADOS, default: 'DISPONIBLE', index: true })
  estado: ItemEstado;

  @Prop({ type: Date, default: () => new Date() })
  creado_en: Date;

  @Prop({ type: Date, default: () => new Date() })
  actualizado_en: Date;
}

export const ItemSchema = SchemaFactory.createForClass(Item);
ItemSchema.index({ estado: 1, tipo: 1 });
