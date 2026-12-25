import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

import appConfig from './config/app.config.js';
import databaseConfig from './database/config/database.config.js';

import type { AllConfigType } from './config/config.type.js';
import { typeOrmOptions } from './database/typeorm-options.js';
import { UsersModule } from './users/users.module.js';
import { RolesModule } from './roles/roles.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      load: [appConfig, databaseConfig],
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (
        configService: ConfigService<AllConfigType>,
      ) =>
        typeOrmOptions(
          configService.getOrThrow('database', {
            infer: true,
          }),
        ),
    }),

    UsersModule,
    RolesModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}