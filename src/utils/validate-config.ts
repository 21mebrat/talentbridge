import {
  plainToInstance,
  type ClassConstructor,
} from 'class-transformer';

import { validateSync } from 'class-validator';

export function validateConfig<T extends object>(
  config: Record<string, unknown>,
  schema: ClassConstructor<T>,
): T {
  const validated = plainToInstance(schema, config, {
    enableImplicitConversion: true,
  });

  const errors = validateSync(validated, {
    skipMissingProperties: false,
    validationError: {
      target: false,
      value: false,
    },
  });

  if (errors.length > 0) {
    const fields = errors
      .map((error) => error.property)
      .join(', ');

    throw new Error(
      `Invalid environment configuration: ${fields}`,
    );
  }

  return validated;
}