import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { HttpM1TiendaClient } from './http/http-m1-tienda.client';
import { HttpM3GarajeClient } from './http/http-m3-garaje.client';
import {
  M1_TIENDA_CLIENT,
  M3_GARAJE_CLIENT,
} from './interfaces/external-clients.interface';
import { MockM1TiendaClient } from './mocks/mock-m1-tienda.client';
import { MockM3GarajeClient } from './mocks/mock-m3-garaje.client';

@Global()
@Module({
  providers: [
    MockM1TiendaClient,
    MockM3GarajeClient,
    HttpM1TiendaClient,
    HttpM3GarajeClient,
    {
      provide: M1_TIENDA_CLIENT,
      useFactory: (
        config: ConfigService,
        mockClient: MockM1TiendaClient,
        httpClient: HttpM1TiendaClient,
      ) => (config.get<string>('USE_MOCKS', 'true') === 'true' ? mockClient : httpClient),
      inject: [ConfigService, MockM1TiendaClient, HttpM1TiendaClient],
    },
    {
      provide: M3_GARAJE_CLIENT,
      useFactory: (
        config: ConfigService,
        mockClient: MockM3GarajeClient,
        httpClient: HttpM3GarajeClient,
      ) => (config.get<string>('USE_MOCKS', 'true') === 'true' ? mockClient : httpClient),
      inject: [ConfigService, MockM3GarajeClient, HttpM3GarajeClient],
    },
  ],
  exports: [M1_TIENDA_CLIENT, M3_GARAJE_CLIENT],
})
export class IntegrationsModule {}
