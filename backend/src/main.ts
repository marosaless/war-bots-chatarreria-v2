import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  const apiPrefix = configService.get<string>('API_PREFIX', 'api/v1/chatarreria');
  const port = Number(configService.get<number>('PORT', 3002));
  const corsOrigin = configService.get<string>('CORS_ORIGIN', 'http://localhost:3000');

  app.setGlobalPrefix(apiPrefix);
  app.enableCors({ origin: corsOrigin });
  app.useGlobalFilters(new AllExceptionsFilter());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const swaggerConfig = new DocumentBuilder()
    .setTitle('WAR-BOTS — Módulo 2: La Chatarrería, Desguace y Subastas (v2)')
    .setDescription(
      'Contrato oficial v2 de las APIs 11–20 sobre chatarreria_db. Bloque 1 implementado (APIs 11, 13, 17); Bloques 2 y 3 listos con stubs documentados.',
    )
    .setVersion('2.0.0')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);

  await app.listen(port);
  Logger.log(
    `API: http://localhost:${port}/${apiPrefix} | Swagger: http://localhost:${port}/docs`,
    'Bootstrap',
  );
}
bootstrap();
