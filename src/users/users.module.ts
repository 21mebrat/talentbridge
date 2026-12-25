import { Module } from '@nestjs/common';

import {
  RelationalUserPersistenceModule,
} from './infrastructure/persistence/relational/relational-persistence.module.js';

import { UsersService } from './users.service.js';

@Module({
  imports: [RelationalUserPersistenceModule],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}