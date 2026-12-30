import { Module } from '@nestjs/common';
import { EmbargosController } from './embargos.controller';

@Module({
  controllers: [EmbargosController],
})
export class EmbargosModule {}
