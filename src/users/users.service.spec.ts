import { beforeEach, describe, expect, it, vi } from 'vitest';

import type { UserReadModel } from './domain/user-read.model.js';
import type { UserRepository } from './infrastructure/persistence/user.repository.js';

import {
  UserProvider,
  UserStatus,
} from './domain/user.js';

import { UsersService } from './users.service.js';

function createUser(): UserReadModel {
  return {
    id: '11111111-1111-4111-8111-111111111111',
    firstName: 'Example',
    lastName: 'Student',
    email: 'student@example.com',
    phone: null,
    provider: UserProvider.Email,
    socialId: null,
    gender: null,
    avatarFileId: null,
    emailVerifiedAt: null,
    lastLoginAt: null,
    status: UserStatus.Active,
    failedLoginAttempts: 0,
    lockedUntil: null,
    preferredLanguage: 'en',
    createdAt: new Date('2026-12-25T08:00:00Z'),
    updatedAt: new Date('2026-12-25T08:00:00Z'),
    deletedAt: null,
  };
}

describe('UsersService', () => {
  const findById = vi.fn<UserRepository['findById']>();
  const findByEmail = vi.fn<UserRepository['findByEmail']>();

  let service: UsersService;

  beforeEach(() => {
    vi.resetAllMocks();

    service = new UsersService({
      findById,
      findByEmail,
    });
  });

  it('returns the repository result for an ID lookup', async () => {
    const user = createUser();
    findById.mockResolvedValue(user);

    expect(await service.findById(user.id)).toBe(user);

    expect(findById).toHaveBeenCalledExactlyOnceWith(user.id);
    expect(findByEmail).not.toHaveBeenCalled();
  });

  it('returns null when an ID is not found', async () => {
    findById.mockResolvedValue(null);

    expect(await service.findById('missing-id')).toBeNull();
  });

  it('delegates email lookup to the repository', async () => {
    const user = createUser();
    findByEmail.mockResolvedValue(user);

    expect(await service.findByEmail(user.email)).toBe(user);

    expect(findByEmail).toHaveBeenCalledExactlyOnceWith(
      user.email,
    );
    expect(findById).not.toHaveBeenCalled();
  });

  it('returns null when an email is not found', async () => {
    findByEmail.mockResolvedValue(null);

    expect(
      await service.findByEmail('missing@example.com'),
    ).toBeNull();
  });

  it('propagates repository failures instead of hiding them', async () => {
    const error = new Error('Repository unavailable');
    findById.mockRejectedValue(error);

    await expect(
      service.findById('example-id'),
    ).rejects.toBe(error);
  });
});