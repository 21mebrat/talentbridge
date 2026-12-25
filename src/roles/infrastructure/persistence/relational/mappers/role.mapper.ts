import { Role } from '../../../../domain/role.js';
import type { RoleEntity } from '../entities/role.entity.js';

export class RoleMapper {
  static toDomain(entity: RoleEntity): Role {
    const role = new Role();

    role.id = entity.id;
    role.code = entity.code;
    role.name = entity.name;

    return role;
  }
}