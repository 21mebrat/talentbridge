import { Module } from '@nestjs/common';

import {
  RelationalRolePersistenceModule,
} from './infrastructure/persistence/relational/relational-persistence.module.js';

import { RolesService } from './roles.service.js';

@Module({
  imports: [RelationalRolePersistenceModule],
  providers: [RolesService],
  exports: [RolesService],
})
export class RolesModule {}