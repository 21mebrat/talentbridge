import 'reflect-metadata';

import { DataSource } from 'typeorm';

import databaseConfig from './config/database.config.js';
import { typeOrmOptions } from './typeorm-options.js';

const config = await databaseConfig();

export default new DataSource(typeOrmOptions(config));