import { registerAs } from '@nestjs/config';
import {
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    Max,
    Min,
} from 'class-validator';

import type { DatabaseConfig } from './database-config.type.js';
import { validateConfig } from '../../utils/validate-config.js';

class DatabaseEnvironmentVariablesValidator {
    @IsNotEmpty()
    @IsString()
    DATABASE_HOST!: string;

    @IsInt()
    @Min(1)
    @Max(65535)
    DATABASE_PORT!: number;

    @IsNotEmpty()
    @IsString()
    DATABASE_USERNAME!: string;

    @IsOptional()
    @IsString()
    DATABASE_PASSWORD?: string;

    @IsNotEmpty()
    @IsString()
    DATABASE_NAME!: string;
}

export default registerAs<DatabaseConfig>('database', () => {
    const env = validateConfig(
        process.env,
        DatabaseEnvironmentVariablesValidator,
    );

    return {
        db_host: env.DATABASE_HOST,
        db_port: env.DATABASE_PORT,
        db_username: env.DATABASE_USERNAME,
        db_password: env.DATABASE_PASSWORD ?? '',
        db_name: env.DATABASE_NAME,
    };
});