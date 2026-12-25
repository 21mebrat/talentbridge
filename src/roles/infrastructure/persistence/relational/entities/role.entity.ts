import {
  Check,
  Column,
  CreateDateColumn,
  Entity,
  PrimaryColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';

import { RoleCode } from '../../../../domain/role.js';

@Entity({ name: 'roles' })
@Unique('uq_roles_code', ['code'])
@Check(
  'chk_roles_code',
  "code IN ('student', 'employer', 'admin')",
)
@Check(
  'chk_roles_name_nonblank',
  'length(btrim(name)) > 0',
)
export class RoleEntity {
  @PrimaryColumn({
    type: 'uuid',
    default: () => 'gen_random_uuid()',
  })
  id!: string;

  @Column({
    type: 'varchar',
    length: 30,
  })
  code!: RoleCode;

  @Column({
    type: 'varchar',
    length: 100,
  })
  name!: string;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
    default: () => 'now()',
  })
  createdAt!: Date;

  @UpdateDateColumn({
    name: 'updated_at',
    type: 'timestamptz',
    default: () => 'now()',
  })
  updatedAt!: Date;
}