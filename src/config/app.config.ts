import { registerAs } from '@nestjs/config';
import {
    IsDefined,
    IsEnum,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    Max,
    Min,
} from 'class-validator';

import type { AppConfig } from './app-config.type.js';
import { validateConfig } from '../utils/validate-config.js';

enum Environment {
    Development = 'development',
    Production = 'production',
    Test = 'test',
}

class EnvironmentVariablesValidator {
    @IsOptional()
    @IsEnum(Environment)
    NODE_ENV?: Environment;

    @IsDefined()
    @IsString()
    @IsNotEmpty()
    APP_NAME!: string;

    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(65535)
    APP_PORT?: number;

    @IsOptional()
    @IsInt()
    @Min(1)
    @Max(65535)
    PORT?: number;

    @IsOptional()
    @IsString()
    CORS_ORIGINS?: string;

    @IsOptional()
    @IsString()
    API_PREFIX?: string;

    @IsOptional()
    @IsString()
    APP_FALLBACK_LANGUAGE?: string;

    @IsOptional()
    @IsString()
    APP_HEADER_LANGUAGE?: string;
}

export default registerAs<AppConfig>('app', () => {
    const env = validateConfig(process.env, EnvironmentVariablesValidator);

    const nodeEnv = env.NODE_ENV ?? Environment.Development;
    const isProduction = nodeEnv === Environment.Production;

    const rawOrigins = env.CORS_ORIGINS;

    // In production, do not guess where the frontend lives.
    if (isProduction && !rawOrigins) {
        throw new Error(
            'Set CORS_ORIGINS when NODE_ENV=production',
        );
    }

    const corsOrigins = (rawOrigins ?? 'http://localhost:3001')
        .split(',')
        .map((origin) => origin.trim())
        .filter((origin) => origin.length > 0);

    if (isProduction && corsOrigins.includes('*')) {
        throw new Error('CORS origins must not contain * in production');
    }

    if (corsOrigins.length === 0) {
        throw new Error('CORS_ORIGINS must contain at least one origin');
    }

    for (const origin of corsOrigins) {
        let parsed: URL;

        try {
            parsed = new URL(origin);
        } catch {
            throw new Error('CORS_ORIGINS contains an invalid origin');
        }

        if (
            !['http:', 'https:'].includes(parsed.protocol) ||
            parsed.origin !== origin
        ) {
            throw new Error(
                'CORS_ORIGINS entries must be HTTP(S) origins without paths or trailing slashes',
            );
        }

        if (isProduction && parsed.protocol !== 'https:') {
            throw new Error('Production CORS origins must use HTTPS');
        }
    }

    return {
        nodeEnv,
        name: env.APP_NAME,
        corsOrigins,
        port: env.APP_PORT ?? env.PORT ?? 3000,
        apiPrefix: env.API_PREFIX ?? 'api/v1',
        fallbackLanguage: env.APP_FALLBACK_LANGUAGE ?? 'en',
        headerLanguage: env.APP_HEADER_LANGUAGE ?? 'accept-language',
    };
});