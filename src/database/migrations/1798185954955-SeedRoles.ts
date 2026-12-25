import type { MigrationInterface, QueryRunner } from "typeorm";

export class SeedRoles1798185954955 implements MigrationInterface {

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
    INSERT INTO "roles" ("code", "name")
    VALUES
      ('student', 'Student'),
      ('employer', 'Employer'),
      ('admin', 'Administrator')
    ON CONFLICT ("code") DO NOTHING
  `);
    }

    public async down(_queryRunner: QueryRunner): Promise<void> {
        throw new Error(
            'Automatic role-seed rollback is disabled. ' +
            'Roles are shared reference data; removal requires a reviewed migration.',
        );
    }

}
