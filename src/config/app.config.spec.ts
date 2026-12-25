import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import appConfig from './app.config.js';
import type { AppConfig } from './app-config.type.js';

const getAppConfig = appConfig as () => AppConfig;

const APP_ENV_KEYS = [
	'NODE_ENV',
	'APP_NAME',
	'APP_PORT',
	'PORT',
	'CORS_ORIGINS',
	'API_PREFIX',
	'APP_FALLBACK_LANGUAGE',
	'APP_HEADER_LANGUAGE',
] as const;

describe('app config', () => {
	let originalEnv: Partial<Record<(typeof APP_ENV_KEYS)[number], string>>;

	beforeEach(() => {
		originalEnv = Object.fromEntries(
			APP_ENV_KEYS.map((key) => [key, process.env[key]]),
		);

		for (const key of APP_ENV_KEYS) {
			delete process.env[key];
		}
		process.env.APP_NAME = 'TalentBridge';
	});

	afterEach(() => {
		for (const key of APP_ENV_KEYS) {
			const value = originalEnv[key];
			if (value === undefined) {
				delete process.env[key];
			} else {
				process.env[key] = value;
			}
		}
	});

	it('uses development defaults when optional values are missing', () => {
		expect(getAppConfig()).toEqual({
			nodeEnv: 'development',
			name: 'TalentBridge',
			corsOrigins: ['http://localhost:3001'],
			port: 3000,
			apiPrefix: 'api',
			fallbackLanguage: 'en',
			headerLanguage: 'accept-language',
		});
	});

	it('coerces configured port values and parses comma-separated origins', () => {
		process.env.APP_PORT = '4100';
		process.env.PORT = '4200';
		process.env.CORS_ORIGINS = ' https://talentbridge.example, https://admin.example, ';
		expect(getAppConfig()).toMatchObject({
			port: 4100,
			corsOrigins: ['https://talentbridge.example', 'https://admin.example'],
		});
	});

	it('uses PORT when APP_PORT is not configured', () => {
		process.env.PORT = '4200';

		expect(getAppConfig().port).toBe(4200);
	});

	it('requires explicit CORS origins in production', () => {
		process.env.NODE_ENV = 'production';

		expect(() => getAppConfig()).toThrow(/Set CORS_ORIGINS/);
	});

	it('rejects wildcard CORS origins in production', () => {
		process.env.NODE_ENV = 'production';
		process.env.CORS_ORIGINS = '*';

		expect(() => getAppConfig()).toThrow('CORS origins must not contain * in production');
	});

	it('rejects an out-of-range port', () => {
		process.env.APP_PORT = '70000';

		expect(() => getAppConfig()).toThrow();
	});

	it('requires an application name', () => {
		delete process.env.APP_NAME;

		expect(() => getAppConfig()).toThrow();
	});
});
