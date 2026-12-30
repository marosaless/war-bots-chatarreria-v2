import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Item, ItemSchema } from '../items/schemas/item.schema';
import { TasacionController } from './tasacion.controller';
import { TasacionService } from './tasacion.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Item.name, schema: ItemSchema }])],
  controllers: [TasacionController],
  providers: [TasacionService],
  exports: [TasacionService],
})
export class TasacionModule {}
