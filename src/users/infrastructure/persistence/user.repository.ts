import type { UserReadModel } from '../../domain/user-read.model.js';

export abstract class UserRepository {
  abstract findById(
    id: string,
  ): Promise<UserReadModel | null>;

  abstract findByEmail(
    email: string,
  ): Promise<UserReadModel | null>;
}