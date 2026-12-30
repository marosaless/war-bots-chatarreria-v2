import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { EmbargosModule } from './embargos/embargos.module';
import { HistorialModule } from './historial/historial.module';
import { IntegrationsModule } from './integrations/integrations.module';
import { ItemsModule } from './items/items.module';
import { SubastasModule } from './subastas/subastas.module';
import { TasacionModule } from './tasacion/tasacion.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../.env'],
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>(
          'MONGODB_URI',
          'mongodb://localhost:27017/chatarreria_db',
        ),
      }),
      inject: [ConfigService],
    }),
    IntegrationsModule,
    ItemsModule,
    TasacionModule,
    SubastasModule,
    EmbargosModule,
    HistorialModule,
  ],
})
export class AppModule {}
