import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import databaseConfig from './database.config.js';
import type { DatabaseConfig } from './database-config.type.js';

const getDatabaseConfig = databaseConfig as () => DatabaseConfig;
const DATABASE_ENV_KEYS = [
  'DATABASE_HOST',
  'DATABASE_PORT',
  'DATABASE_USERNAME',
  'DATABASE_PASSWORD',
  'DATABASE_NAME',
] as const;

describe('database config', () => {
  let originalEnv: Partial<
    Record<(typeof DATABASE_ENV_KEYS)[number], string>
  >;

  beforeEach(() => {
    originalEnv = Object.fromEntries(
      DATABASE_ENV_KEYS.map((key) => [key, process.env[key]]),
    );

    process.env.DATABASE_HOST = 'localhost';
    process.env.DATABASE_PORT = '5432';
    process.env.DATABASE_USERNAME = 'postgres';
    process.env.DATABASE_PASSWORD = 'secret';
    process.env.DATABASE_NAME = 'talentbridge';
  });

  afterEach(() => {
    for (const key of DATABASE_ENV_KEYS) {
      const value = originalEnv[key];
      if (value === undefined) {
        delete process.env[key];
      } else {
        process.env[key] = value;
      }
    }
  });

  it('returns validated database settings with a numeric port', () => {
    expect(getDatabaseConfig()).toEqual({
      db_host: 'localhost',
      db_port: 5432,
      db_username: 'postgres',
      db_password: 'secret',
      db_name: 'talentbridge',
    });
  });

  it('defaults an omitted password to an empty string', () => {
    delete process.env.DATABASE_PASSWORD;

    expect(getDatabaseConfig().db_password).toBe('');
  });

  it('rejects an invalid database port', () => {
    process.env.DATABASE_PORT = 'not-a-port';

    expect(() => getDatabaseConfig()).toThrow();
  });

  it('rejects a port outside the valid range', () => {
    process.env.DATABASE_PORT = '70000';

    expect(() => getDatabaseConfig()).toThrow();
  });

  it('rejects missing required settings', () => {
    delete process.env.DATABASE_HOST;

    expect(() => getDatabaseConfig()).toThrow();
  });
});
