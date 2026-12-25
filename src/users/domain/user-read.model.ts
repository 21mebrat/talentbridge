import type { User } from './user.js';

export type UserReadModel = Omit<User, 'passwordHash'>;