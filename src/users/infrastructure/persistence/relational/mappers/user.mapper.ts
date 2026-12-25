import type { UserReadModel } from '../../../../domain/user-read.model.js';
import type { UserEntity } from '../entities/user.entity.js';

export class UserMapper {
  static toReadModel(entity: UserEntity): UserReadModel {
    return {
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
    };
  }
}