import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module.js';
import type { AllConfigType } from './config/config.type.js';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  const configService =
    app.get<ConfigService<AllConfigType>>(ConfigService);

  const config = configService.getOrThrow('app', {
    infer: true,
  });

  app.setGlobalPrefix(config.apiPrefix);

  app.enableCors({
    origin: config.corsOrigins,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      forbidUnknownValues: true,
      transform: true,
      validationError: {
        target: false,
        value: false,
      },
    }),
  );

  app.enableShutdownHooks();

  await app.listen(config.port);
}

await bootstrap();