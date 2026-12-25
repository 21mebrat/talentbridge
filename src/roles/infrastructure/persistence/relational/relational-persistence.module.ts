import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { RoleRepository } from '../role.repository.js';
import { RoleEntity } from './entities/role.entity.js';
import { RoleRelationalRepository } from './repositories/role.repository.js';

@Module({
  imports: [TypeOrmModule.forFeature([RoleEntity])],
  providers: [
    {
      provide: RoleRepository,
      useClass: RoleRelationalRepository,
    },
  ],
  exports: [RoleRepository],
})
export class RelationalRolePersistenceModule {}