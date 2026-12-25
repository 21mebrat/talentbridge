import { beforeEach, describe, expect, it, vi } from 'vitest';

import { RoleCode } from './domain/role.js';
import type { Role } from './domain/role.js';
import type { RoleRepository } from './infrastructure/persistence/role.repository.js';

import { RolesService } from './roles.service.js';

describe('RolesService', () => {
  const findByCode = vi.fn<RoleRepository['findByCode']>();

  let service: RolesService;

  beforeEach(() => {
    vi.resetAllMocks();

    service = new RolesService({
      findByCode,
    });
  });

  it.each([
    RoleCode.Student,
    RoleCode.Employer,
    RoleCode.Admin,
  ])('looks up the %s role by code', async (code) => {
    const role: Role = {
      id: '11111111-1111-4111-8111-111111111111',
      code,
      name: code,
    };

    findByCode.mockResolvedValue(role);

    expect(await service.findByCode(code)).toBe(role);
    expect(findByCode).toHaveBeenCalledExactlyOnceWith(code);
  });

  it('returns null when the role is missing', async () => {
    findByCode.mockResolvedValue(null);

    expect(
      await service.findByCode(RoleCode.Student),
    ).toBeNull();
  });

  it('propagates repository failures', async () => {
    const error = new Error('Repository unavailable');
    findByCode.mockRejectedValue(error);

    await expect(
      service.findByCode(RoleCode.Student),
    ).rejects.toBe(error);
  });
});