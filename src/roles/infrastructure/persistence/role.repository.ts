import type {
  Role,
  RoleCode,
} from '../../domain/role.js';

export abstract class RoleRepository {
  abstract findByCode(code: RoleCode): Promise<Role | null>;
}