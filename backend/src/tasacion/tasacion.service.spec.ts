import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { MockM3GarajeClient } from '../integrations/mocks/mock-m3-garaje.client';
import { Item } from '../items/schemas/item.schema';
import { TasacionService } from './tasacion.service';

describe('TasacionService (v2)', () => {
  let service: TasacionService;
  let mockItemModel: { findOne: jest.Mock };

  beforeEach(async () => {
    mockItemModel = { findOne: jest.fn() };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TasacionService,
        { provide: getModelToken(Item.name), useValue: mockItemModel },
      ],
    }).compile();
    service = module.get<TasacionService>(TasacionService);
  });

  describe('calcularPrecioRemate', () => {
    it('caso oficial PDF v2: precio_lista=100, HP_actual=20, HP_max=100 -> remate=10, descuento=90% (sin tope 80%)', () => {
      const result = service.calcularPrecioRemate({
        precio_lista: 100,
        hp_actual: 20,
        hp_max: 100,
      });
      expect(result).toEqual({ precio_remate: 10, porcentaje_descuento: 90 });
    });

    it('redondea a 2 decimales correctamente', () => {
      const result = service.calcularPrecioRemate({
        precio_lista: 999.99,
        hp_actual: 17,
        hp_max: 73,
      });
      expect(result.precio_remate).toBe(116.44);
      expect(result.porcentaje_descuento).toBe(88.36);
    });

    it('valida hp_actual = 0 -> remate = 0 y descuento = 100%', () => {
      expect(
        service.calcularPrecioRemate({
          precio_lista: 500,
          hp_actual: 0,
          hp_max: 100,
        }),
      ).toEqual({ precio_remate: 0, porcentaje_descuento: 100 });
    });

    it('lanza BadRequestException si hp_max <= 0', () => {
      expect(() =>
        service.calcularPrecioRemate({ precio_lista: 100, hp_actual: 20, hp_max: 0 }),
      ).toThrow(BadRequestException);
      expect(() =>
        service.calcularPrecioRemate({ precio_lista: 100, hp_actual: 20, hp_max: -10 }),
      ).toThrow(BadRequestException);
    });

    it('lanza BadRequestException si hp_actual < 0', () => {
      expect(() =>
        service.calcularPrecioRemate({ precio_lista: 100, hp_actual: -1, hp_max: 100 }),
      ).toThrow(BadRequestException);
    });
  });

  describe('cumpleUmbralEmbargo', () => {
    it('activa embargo cuando HP < 25% estricto', () => {
      expect(service.cumpleUmbralEmbargo(24.99, 100)).toBe(true);
      expect(service.cumpleUmbralEmbargo(0, 100)).toBe(true);
    });

    it('NO activa embargo cuando HP == 25% o superior', () => {
      expect(service.cumpleUmbralEmbargo(25, 100)).toBe(false);
      expect(service.cumpleUmbralEmbargo(50, 100)).toBe(false);
    });
  });

  describe('tasarPorItemId', () => {
    it('retorna contrato oficial { item_id, precio_base, porcentaje_descuento, precio_remate }', async () => {
      mockItemModel.findOne.mockReturnValue({
        lean: () => ({
          exec: async () => ({
            instancia_id: 'item-001',
            precio_lista: 100,
            hp_actual: 20,
            hp_max: 100,
          }),
        }),
      });

      const res = await service.tasarPorItemId('item-001');
      expect(res).toEqual({
        item_id: 'item-001',
        precio_base: 100,
        porcentaje_descuento: 90,
        precio_remate: 10,
      });
    });

    it('lanza NotFoundException si no existe el artículo', async () => {
      mockItemModel.findOne.mockReturnValue({
        lean: () => ({ exec: async () => null }),
      });
      await expect(service.tasarPorItemId('no-existe')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('MockM3GarajeClient', () => {
    it('simula 409 Conflict cuando no hay saldo suficiente', async () => {
      const m3 = new MockM3GarajeClient();
      await expect(
        m3.actualizarSaldo('jugador-sin-saldo', {
          monto: 100,
          operacion: 'DEBITO',
          concepto: 'Adjudicación subasta',
        }),
      ).rejects.toThrow(ConflictException);
    });
  });
});
