import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model } from 'mongoose';
import {
  HistorialRemate,
  HistorialRemateDocument,
} from '../historial/schemas/historial-remate.schema';
import {
  DescontarStockDto,
  DescontarStockResponseDto,
} from './dto/descontar-stock.dto';
import { ListarItemsQueryDto } from './dto/listar-items-query.dto';
import { Item, ItemDocument } from './schemas/item.schema';

@Injectable()
export class ItemsService {
  constructor(
    @InjectModel(Item.name) private readonly itemModel: Model<ItemDocument>,
    @InjectModel(HistorialRemate.name)
    private readonly historialModel: Model<HistorialRemateDocument>,
  ) {}

  /**
   * API 11: GET /api/v1/chatarreria/items
   */
  async listarItems(query: ListarItemsQueryDto) {
    const filter: FilterQuery<ItemDocument> = {};
    const disponible = query.disponible ?? true;

    if (disponible) {
      filter.estado = 'DISPONIBLE';
    }
    if (query.tipo) {
      filter.tipo = query.tipo;
    }

    const docs = await this.itemModel
      .find(filter)
      .sort({ creado_en: -1 })
      .lean()
      .exec();

    return {
      items: docs.map((doc) => ({
        id: doc.instancia_id,
        nombre_item: doc.nombre_item,
        hp_actual: doc.hp_actual,
        precio_remate: doc.precio_remate,
        imagen_url: doc.imagen_url ?? null,
      })),
    };
  }

  /**
   * API 13: POST /api/v1/chatarreria/descontar-stock
   * Actualización atómica en MongoDB para evitar doble venta concurrente.
   * Registra la venta/retiro en `historial_remates`.
   */
  async descontarStock(
    dto: DescontarStockDto,
  ): Promise<DescontarStockResponseDto> {
    const now = new Date();
    const updated = await this.itemModel
      .findOneAndUpdate(
        {
          instancia_id: dto.item_id,
          estado: 'DISPONIBLE',
        },
        {
          $set: {
            estado: 'RETIRADO',
            actualizado_en: now,
          },
        },
        { new: true },
      )
      .exec();

    if (!updated) {
      const existing = await this.itemModel
        .findOne({ instancia_id: dto.item_id })
        .lean()
        .exec();
      if (!existing) {
        throw new NotFoundException(`No se encontró el artículo ${dto.item_id}`);
      }
      throw new ConflictException(
        `El artículo ${dto.item_id} no está disponible (estado actual: ${existing.estado})`,
      );
    }

    await this.historialModel.create({
      item_id: updated.instancia_id,
      tipo_evento: 'VENTA_M1',
      fecha: now,
      precio_final: updated.precio_remate,
      comprador_id: dto.comprador_id,
      transaccion_m1_id: dto.transaccion_m1_id,
    });

    return {
      item_id: updated.instancia_id,
      estado: 'RESERVADO_Y_RETIRADO',
    };
  }
}
