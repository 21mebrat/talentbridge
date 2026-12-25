import { Injectable } from '@nestjs/common';

import type { UserReadModel } from './domain/user-read.model.js';
import { UserRepository } from './infrastructure/persistence/user.repository.js';
import { NullableType } from '../utils/types/nullable.type.js';

@Injectable()
export class UsersService {
    constructor(
        private readonly userRepository: UserRepository,
    ) { }

    findById(id: string): Promise<NullableType<UserReadModel>> {
        return this.userRepository.findById(id);
    }

    findByEmail(email: string): Promise<NullableType<UserReadModel>> {
        return this.userRepository.findByEmail(email);
    }
}