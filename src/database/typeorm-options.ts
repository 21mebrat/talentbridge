import { join } from 'node:path';
import type { DataSourceOptions } from 'typeorm';
import type { DatabaseConfig } from './config/database-config.type.js';

export const typeOrmOptions = (
  config: DatabaseConfig,
): DataSourceOptions => ({
  type: 'postgres',

  host: config.db_host,
  port: config.db_port,
  username: config.db_username,
  password: config.db_password,
  database: config.db_name,

  synchronize: false,
  migrationsRun: false,
  dropSchema: false,

  entities: [
    join(import.meta.dirname, '../**/*.entity.js'),
  ],

  migrations: [
    join(import.meta.dirname, 'migrations/*.js'),
  ],
});