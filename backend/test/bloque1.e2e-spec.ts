import { INestApplication, ValidationPipe } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { AllExceptionsFilter } from '../src/common/filters/all-exceptions.filter';
import { EmbargosController } from '../src/embargos/embargos.controller';
import { HistorialController } from '../src/historial/historial.controller';
import { HistorialRemate } from '../src/historial/schemas/historial-remate.schema';
import { ItemsController } from '../src/items/items.controller';
import { ItemsService } from '../src/items/items.service';
import { Item } from '../src/items/schemas/item.schema';
import { SubastasController } from '../src/subastas/subastas.controller';
import { TasacionController } from '../src/tasacion/tasacion.controller';
import { TasacionService } from '../src/tasacion/tasacion.service';

describe('Chatarrería Bloque 1 API (E2E)', () => {
  let app: INestApplication;
  const itemsStore = new Map<string, any>();
  const historialStore: any[] = [];

  const mockItemModel = {
    find: (filter: Record<string, any>) => {
      const results = Array.from(itemsStore.values()).filter((doc) => {
        if (filter.estado && doc.estado !== filter.estado) return false;
        if (filter.tipo && doc.tipo !== filter.tipo) return false;
        return true;
      });
      return {
        sort: () => ({
          lean: () => ({
            exec: async () => results,
          }),
        }),
      };
    },
    findOne: ({ instancia_id }: { instancia_id: string }) => ({
      lean: () => ({
        exec: async () => itemsStore.get(instancia_id) ?? null,
      }),
    }),
    findOneAndUpdate: (filter: Record<string, any>, update: Record<string, any>) => ({
      exec: async () => {
        const doc = itemsStore.get(filter.instancia_id);
        if (!doc) return null;
        if (filter.estado && doc.estado !== filter.estado) return null;
        const updated = { ...doc, ...update.$set };
        itemsStore.set(filter.instancia_id, updated);
        return updated;
      },
    }),
  };

  const mockHistorialModel = {
    create: async (entry: Record<string, any>) => {
      historialStore.push(entry);
      return entry;
    },
  };

  beforeEach(async () => {
    itemsStore.clear();
    historialStore.length = 0;

    itemsStore.set('item-001', {
      instancia_id: 'item-001',
      nombre_item: 'Robot de ejemplo',
      tipo: 'robot',
      precio_lista: 100,
      precio_remate: 10,
      hp_actual: 20,
      hp_max: 100,
      imagen_url: 'https://example.com/robot.png',
      estado: 'DISPONIBLE',
      creado_en: new Date(),
      actualizado_en: new Date(),
    });

    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [
        ItemsController,
        TasacionController,
        EmbargosController,
        SubastasController,
        HistorialController,
      ],
      providers: [
        ItemsService,
        TasacionService,
        { provide: getModelToken(Item.name), useValue: mockItemModel },
        { provide: getModelToken(HistorialRemate.name), useValue: mockHistorialModel },
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix('api/v1/chatarreria');
    app.useGlobalFilters(new AllExceptionsFilter());
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('API 11 — GET /api/v1/chatarreria/items?disponible=true&tipo=robot', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/v1/chatarreria/items?disponible=true&tipo=robot')
      .expect(200);

    expect(res.body).toEqual({
      items: [
        {
          id: 'item-001',
          nombre_item: 'Robot de ejemplo',
          hp_actual: 20,
          precio_remate: 10,
          imagen_url: 'https://example.com/robot.png',
        },
      ],
    });
  });

  it('API 17 — GET /api/v1/chatarreria/tasacion/item-001', async () => {
    const res = await request(app.getHttpServer())
      .get('/api/v1/chatarreria/tasacion/item-001')
      .expect(200);

    expect(res.body).toEqual({
      item_id: 'item-001',
      precio_base: 100,
      porcentaje_descuento: 90,
      precio_remate: 10,
    });
  });

  it('API 13 — POST /api/v1/chatarreria/descontar-stock es atómico, audita en historial_remates y evita doble venta', async () => {
    const first = await request(app.getHttpServer())
      .post('/api/v1/chatarreria/descontar-stock')
      .send({
        item_id: 'item-001',
        comprador_id: 'jugador-007',
        transaccion_m1_id: 'tx-m1-123',
      })
      .expect(200);

    expect(first.body).toEqual({
      item_id: 'item-001',
      estado: 'RESERVADO_Y_RETIRADO',
    });

    expect(historialStore).toHaveLength(1);
    expect(historialStore[0]).toMatchObject({
      item_id: 'item-001',
      tipo_evento: 'VENTA_M1',
      precio_final: 10,
      comprador_id: 'jugador-007',
      transaccion_m1_id: 'tx-m1-123',
    });

    await request(app.getHttpServer())
      .post('/api/v1/chatarreria/descontar-stock')
      .send({
        item_id: 'item-001',
        comprador_id: 'jugador-008',
        transaccion_m1_id: 'tx-m1-124',
      })
      .expect(409);
  });

  it('Stub API 12 — POST /api/v1/chatarreria/recepcion-desecho responde 501', async () => {
    await request(app.getHttpServer())
      .post('/api/v1/chatarreria/recepcion-desecho')
      .send({
        robot_id: 'robot-001',
        combate_id: 'cmb_001',
        jugador_anterior_id: 'jug_202',
        piezas_embargadas: [
          {
            pieza_instancia_id: 'pza_001',
            nombre_item: 'Láser Plasma X',
            tipo: 'arma',
            precio_lista: 100,
            hp_restante: 20,
            hp_max: 100,
          },
        ],
        hp_restante: 20,
      })
      .expect(501);
  });
});
