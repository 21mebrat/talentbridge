import type { DatabaseConfig } from '../database/config/database-config.type.js';
import type { AppConfig } from './app-config.type.js';

export type AllConfigType = {
  app: AppConfig;
  database: DatabaseConfig;
};