import { describe, expect, it } from 'vitest';

import {
    Gender,
    UserProvider,
    UserStatus,
} from '../../../../domain/user.js';

import { UserEntity } from '../entities/user.entity.js';
import { UserMapper } from './user.mapper.js';

function createUserEntity(): UserEntity {
    return Object.assign(new UserEntity(), {
        id: '11111111-1111-4111-8111-111111111111',
        firstName: 'Example',
        lastName: 'Student',
        email: 'student@example.com',
        phone: null,

        provider: UserProvider.Email,
        socialId: null,
        passwordHash: 'test-only-placeholder',

        gender: null,
        avatarFileId: null,

        emailVerifiedAt: new Date('2026-12-25T08:00:00Z'),
        lastLoginAt: null,

        status: UserStatus.Active,
        failedLoginAttempts: 0,
        lockedUntil: null,

        preferredLanguage: 'en',

        createdAt: new Date('2026-12-25T07:00:00Z'),
        updatedAt: new Date('2026-12-25T08:00:00Z'),
        deletedAt: null,
    } satisfies UserEntity);
}

describe('UserMapper', () => {
    it('maps every read-model field without passwordHash', () => {
        const entity = createUserEntity();

        const result = UserMapper.toReadModel(entity);

        expect(result).toStrictEqual({
            id: entity.id,
            firstName: entity.firstName,
            lastName: entity.lastName,
            email: entity.email,
            phone: entity.phone,
            provider: entity.provider,
            socialId: entity.socialId,
            gender: entity.gender,
            avatarFileId: entity.avatarFileId,
            emailVerifiedAt: entity.emailVerifiedAt,
            lastLoginAt: entity.lastLoginAt,
            status: entity.status,
            failedLoginAttempts: entity.failedLoginAttempts,
            lockedUntil: entity.lockedUntil,
            preferredLanguage: entity.preferredLanguage,
            createdAt: entity.createdAt,
            updatedAt: entity.updatedAt,
            deletedAt: entity.deletedAt,
        });

        expect(result).not.toHaveProperty('passwordHash');
        expect(result).not.toBe(entity);
    });

    it('preserves populated nullable fields and security state', () => {
        const entity = createUserEntity();

        entity.provider = UserProvider.Google;
        entity.socialId = 'example-provider-subject';
        entity.passwordHash = null;
        entity.phone = '+251911000000';
        entity.gender = Gender.Male;
        entity.avatarFileId = '22222222-2222-4222-8222-222222222222';
        entity.lastLoginAt = new Date('2026-12-25T09:00:00Z');
        entity.status = UserStatus.Suspended;
        entity.failedLoginAttempts = 3;
        entity.lockedUntil = new Date('2026-12-25T10:00:00Z');
        entity.deletedAt = new Date('2026-12-25T11:00:00Z');

        const result = UserMapper.toReadModel(entity);

        expect(result).toMatchObject({
            provider: entity.provider,
            socialId: entity.socialId,
            phone: entity.phone,
            gender: entity.gender,
            avatarFileId: entity.avatarFileId,
            lastLoginAt: entity.lastLoginAt,
            status: entity.status,
            failedLoginAttempts: entity.failedLoginAttempts,
            lockedUntil: entity.lockedUntil,
            deletedAt: entity.deletedAt,
        });

        expect(result).not.toHaveProperty('passwordHash');
    });

    it('preserves an unverified email state', () => {
        const entity = createUserEntity();
        entity.emailVerifiedAt = null;

        expect(
            UserMapper.toReadModel(entity).emailVerifiedAt,
        ).toBeNull();
    });
});