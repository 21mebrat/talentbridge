import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull } from 'typeorm';

import type { Repository } from 'typeorm';

import type { UserReadModel } from '../../../../domain/user-read.model.js';
import { UserRepository } from '../../user.repository.js';
import { UserEntity } from '../entities/user.entity.js';
import { UserMapper } from '../mappers/user.mapper.js';

@Injectable()
export class UserRelationalRepository
  implements UserRepository
{
  constructor(
    @InjectRepository(UserEntity)
    private readonly repository: Repository<UserEntity>,
  ) {}

  async findById(id: string): Promise<UserReadModel | null> {
    const entity = await this.repository.findOne({
      where: {
        id,
        deletedAt: IsNull(),
      },
    });

    return entity ? UserMapper.toReadModel(entity) : null;
  }

  async findByEmail(
    email: string,
  ): Promise<UserReadModel | null> {
    const entity = await this.repository.findOne({
      where: {
        email: email.trim(),
        deletedAt: IsNull(),
      },
    });

    return entity ? UserMapper.toReadModel(entity) : null;
  }
}