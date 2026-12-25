import { Module } from '@nestjs/common';
import { RelationalUserPersistenceModule } from './infrastructure/persistence/relational/relational-persistence.module.js';

@Module({
    imports: [RelationalUserPersistenceModule],
    exports: [RelationalUserPersistenceModule],

})
export class UsersModule { }
