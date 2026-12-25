import 'reflect-metadata';

import { randomUUID } from 'node:crypto';

import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
} from 'vitest';

import { DataSource } from 'typeorm';
import type { QueryRunner } from 'typeorm';

import databaseConfig from '../../src/database/config/database.config.js';
import { typeOrmOptions } from '../../src/database/typeorm-options.js';

import {
  UserProvider,
  UserStatus,
} from '../../src/users/domain/user.js';

import {
  UserEntity,
} from '../../src/users/infrastructure/persistence/relational/entities/user.entity.js';

import {
  UserRelationalRepository,
} from '../../src/users/infrastructure/persistence/relational/repositories/user.repository.js';

describe('UserRelationalRepository — PostgreSQL', () => {
  let dataSource: DataSource | undefined;
  let runner: QueryRunner | undefined;
  let repository: UserRelationalRepository;

  let fixtureId: string;
  let fixtureEmail: string;

  beforeAll(async () => {
    if (
      process.env.NODE_ENV !== 'test' ||
      process.env.DATABASE_NAME !== 'talentbridge' ||
      process.env.ALLOW_SHARED_DB_TESTS !== 'yes'
    ) {
      throw new Error(
        'Explicit test configuration and shared-database opt-in required',
      );
    }

    const config = await databaseConfig();

    dataSource = new DataSource({
      ...typeOrmOptions(config),

      // Explicit metadata: this test does not use compiled entity globs.
      entities: [UserEntity],

      migrations: [],
      migrationsRun: false,
      synchronize: false,
      dropSchema: false,

      // Do not install extensions while initializing tests.
    //   installExtensions: false,

      logging: false,
    });

    await dataSource.initialize();

    const rows: Array<{ database: string }> =
      await dataSource.query(
        'SELECT current_database() AS database',
      );

    if (rows[0]?.database !== 'talentbridge') {
      throw new Error('Connected to an unexpected database');
    }
  });

  beforeEach(async () => {
    if (!dataSource?.isInitialized) {
      throw new Error('Test database is not initialized');
    }

    runner = dataSource.createQueryRunner();

    await runner.connect();
    await runner.startTransaction();

    const ormRepository =
      runner.manager.getRepository(UserEntity);

    // Inject the transaction-bound repository, not a global repository.
    repository = new UserRelationalRepository(ormRepository);

    fixtureId = randomUUID();
    fixtureEmail = `repository-test-${randomUUID()}@example.com`;

    await ormRepository.insert({
      id: fixtureId,
      firstName: 'Repository',
      lastName: 'Fixture',
      email: fixtureEmail,
      provider: UserProvider.Email,
      passwordHash: 'test-only-not-a-real-password-hash',
      status: UserStatus.Active,
    });
  });

  afterEach(async () => {
    const currentRunner = runner;
    runner = undefined;

    if (!currentRunner) return;

    try {
      if (currentRunner.isTransactionActive) {
        await currentRunner.rollbackTransaction();
      }
    } finally {
      if (!currentRunner.isReleased) {
        await currentRunner.release();
      }
    }
  });

  afterAll(async () => {
    if (dataSource?.isInitialized) {
      await dataSource.destroy();
    }
  });

  it('finds an existing user by ID', async () => {
    const user = await repository.findById(fixtureId);

    expect(user?.id).toBe(fixtureId);
    expect(user?.email).toBe(fixtureEmail);
    expect(user).not.toHaveProperty('passwordHash');
  });

  it('finds email case-insensitively and trims input', async () => {
    const user = await repository.findByEmail(
      `  ${fixtureEmail.toUpperCase()}  `,
    );

    expect(user?.id).toBe(fixtureId);
  });

  it('returns null for missing users', async () => {
    expect(
      await repository.findById(randomUUID()),
    ).toBeNull();

    expect(
      await repository.findByEmail(
        `missing-${randomUUID()}@example.com`,
      ),
    ).toBeNull();
  });

  it('excludes soft-deleted users from both lookups', async () => {
    await runner!.manager.getRepository(UserEntity).update(
      { id: fixtureId },
      { deletedAt: new Date() },
    );

    expect(
      await repository.findById(fixtureId),
    ).toBeNull();

    expect(
      await repository.findByEmail(fixtureEmail),
    ).toBeNull();
  });

  it('does not load password_hash in ordinary queries', async () => {
    const ormRepository =
      runner!.manager.getRepository(UserEntity);

    const ordinary = await ormRepository.findOneByOrFail({
      id: fixtureId,
    });

    expect(ordinary.passwordHash).toBeUndefined();

    // Prove the fixture really has a stored hash.
    const explicitlySelected = await ormRepository
      .createQueryBuilder('user')
      .addSelect('user.passwordHash')
      .where('user.id = :id', { id: fixtureId })
      .getOneOrFail();

    expect(explicitlySelected.passwordHash).toBe(
      'test-only-not-a-real-password-hash',
    );
  });
});