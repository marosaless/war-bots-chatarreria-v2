import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Puja, PujaSchema } from './schemas/puja.schema';
import { Subasta, SubastaSchema } from './schemas/subasta.schema';
import { SubastasController } from './subastas.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Subasta.name, schema: SubastaSchema },
      { name: Puja.name, schema: PujaSchema },
    ]),
  ],
  controllers: [SubastasController],
  exports: [MongooseModule],
})
export class SubastasModule {}
