import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
  HistorialRemate,
  HistorialRemateSchema,
} from './schemas/historial-remate.schema';
import { HistorialController } from './historial.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: HistorialRemate.name, schema: HistorialRemateSchema },
    ]),
  ],
  controllers: [HistorialController],
  exports: [MongooseModule],
})
export class HistorialModule {}
