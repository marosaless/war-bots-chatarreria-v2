import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Item, ItemDocument } from '../items/schemas/item.schema';
import { TasacionResponseDto } from './dto/tasacion-response.dto';

export interface CalculoTasacionInput {
  precio_lista: number;
  hp_actual: number;
  hp_max: number;
}

export const FACTOR_BASE_REMATE = 0.5;
export const UMBRAL_EMBARGO_PORCENTAJE = 25;

const round2 = (n: number): number =>
  Math.round((n + Number.EPSILON) * 100) / 100;

@Injectable()
export class TasacionService {
  constructor(
    @InjectModel(Item.name) private readonly itemModel: Model<ItemDocument>,
  ) {}

  /**
   * Fórmula oficial v2 (sin tope del 80%):
   * precio_remate = round(precio_lista * 0.5 * (hp_actual / hp_max), 2)
   */
  calcularPrecioRemate(input: CalculoTasacionInput): {
    precio_remate: number;
    porcentaje_descuento: number;
  } {
    const { precio_lista, hp_actual, hp_max } = input;

    if (typeof hp_max !== 'number' || Number.isNaN(hp_max) || hp_max <= 0) {
      throw new BadRequestException('hp_max debe ser mayor que 0');
    }
    if (
      typeof hp_actual !== 'number' ||
      Number.isNaN(hp_actual) ||
      hp_actual < 0
    ) {
      throw new BadRequestException('hp_actual debe ser mayor o igual que 0');
    }
    if (
      typeof precio_lista !== 'number' ||
      Number.isNaN(precio_lista) ||
      precio_lista < 0
    ) {
      throw new BadRequestException('precio_lista debe ser mayor o igual que 0');
    }

    const precio_remate = round2(
      precio_lista * FACTOR_BASE_REMATE * (hp_actual / hp_max),
    );
    const porcentaje_descuento =
      precio_lista === 0
        ? 0
        : round2((1 - precio_remate / precio_lista) * 100);

    return { precio_remate, porcentaje_descuento };
  }

  /**
   * Regla oficial de embargo: HP < 25% estricto.
   * Exactamente 25% NO activa embargo.
   */
  cumpleUmbralEmbargo(hp_actual: number, hp_max: number): boolean {
    if (typeof hp_max !== 'number' || Number.isNaN(hp_max) || hp_max <= 0) {
      throw new BadRequestException('hp_max debe ser mayor que 0');
    }
    if (
      typeof hp_actual !== 'number' ||
      Number.isNaN(hp_actual) ||
      hp_actual < 0
    ) {
      throw new BadRequestException('hp_actual debe ser mayor o igual que 0');
    }
    return (hp_actual / hp_max) * 100 < UMBRAL_EMBARGO_PORCENTAJE;
  }

  async tasarPorItemId(itemId: string): Promise<TasacionResponseDto> {
    const item = await this.itemModel
      .findOne({ instancia_id: itemId })
      .lean()
      .exec();
    if (!item) {
      throw new NotFoundException(`No se encontró el artículo ${itemId}`);
    }

    const { precio_remate, porcentaje_descuento } = this.calcularPrecioRemate({
      precio_lista: item.precio_lista,
      hp_actual: item.hp_actual,
      hp_max: item.hp_max,
    });

    return {
      item_id: item.instancia_id,
      precio_base: item.precio_lista,
      porcentaje_descuento,
      precio_remate,
    };
  }
}
