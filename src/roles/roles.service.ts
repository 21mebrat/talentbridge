import { Injectable } from '@nestjs/common';

import type { Role, RoleCode } from './domain/role.js';
import { RoleRepository } from './infrastructure/persistence/role.repository.js';

@Injectable()
export class RolesService {
  constructor(
    private readonly roleRepository: RoleRepository,
  ) {}

  findByCode(code: RoleCode): Promise<Role | null> {
    return this.roleRepository.findByCode(code);
  }
}