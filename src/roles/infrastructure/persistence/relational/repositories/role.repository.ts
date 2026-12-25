import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import type { Repository } from 'typeorm';
import type {
  Role,
  RoleCode,
} from '../../../../domain/role.js';

import { RoleRepository } from '../../role.repository.js';
import { RoleEntity } from '../entities/role.entity.js';
import { RoleMapper } from '../mappers/role.mapper.js';

@Injectable()
export class RoleRelationalRepository
  implements RoleRepository
{
  constructor(
    @InjectRepository(RoleEntity)
    private readonly repository: Repository<RoleEntity>,
  ) {}

  async findByCode(code: RoleCode): Promise<Role | null> {
    const entity = await this.repository.findOne({
      where: { code },
    });

    return entity ? RoleMapper.toDomain(entity) : null;
  }
}