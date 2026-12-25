import {
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryColumn,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { UserEntity } from './user.entity.js';
import { RoleEntity } from
  '../../../../../roles/infrastructure/persistence/relational/entities/role.entity.js';

@Entity({ name: 'user_roles' })
@Index('idx_user_roles_role_id', ['roleId'])
export class UserRoleEntity {
  @PrimaryColumn({
    name: 'user_id',
    type: 'uuid',
  })
  userId!: string;

  @PrimaryColumn({
    name: 'role_id',
    type: 'uuid',
  })
  roleId!: string;

  @ManyToOne(() => UserEntity, {
    nullable: false,
    onDelete: 'RESTRICT',
    onUpdate: 'RESTRICT',
    cascade: false,
  })
  @JoinColumn({
    name: 'user_id',
    referencedColumnName: 'id',
    foreignKeyConstraintName: 'fk_user_roles_user',
  })
  user!: Relation<UserEntity>;

  @ManyToOne(() => RoleEntity, {
    nullable: false,
    onDelete: 'RESTRICT',
    onUpdate: 'RESTRICT',
    cascade: false,
  })
  @JoinColumn({
    name: 'role_id',
    referencedColumnName: 'id',
    foreignKeyConstraintName: 'fk_user_roles_role',
  })
  role!: Relation<RoleEntity>;

  @CreateDateColumn({
    name: 'created_at',
    type: 'timestamptz',
    default: () => 'now()',
  })
  createdAt!: Date;
}