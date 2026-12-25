import type { MigrationInterface, QueryRunner } from "typeorm";

export class InitialIdentity1798185325117 implements MigrationInterface {
    name = 'InitialIdentity1798185325117'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `CREATE EXTENSION IF NOT EXISTS "citext"`,
        );
        await queryRunner.query(`CREATE TABLE "roles" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "code" character varying(30) NOT NULL, "name" character varying(100) NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "uq_roles_code" UNIQUE ("code"), CONSTRAINT "chk_roles_name_nonblank" CHECK (length(btrim(name)) > 0), CONSTRAINT "chk_roles_code" CHECK (code IN ('student', 'employer', 'admin')), CONSTRAINT "PK_c1433d71a4838793a49dcad46ab" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "users" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "first_name" character varying(100) NOT NULL, "last_name" character varying(100) NOT NULL, "email" citext NOT NULL, "phone" character varying(20), "provider" text NOT NULL DEFAULT 'email', "social_id" text, "password_hash" text, "gender" text, "avatar_file_id" uuid, "email_verified_at" TIMESTAMP WITH TIME ZONE, "last_login_at" TIMESTAMP WITH TIME ZONE, "status" text NOT NULL DEFAULT 'active', "failed_login_attempts" integer NOT NULL DEFAULT '0', "locked_until" TIMESTAMP WITH TIME ZONE, "preferred_language" character varying(10) NOT NULL DEFAULT 'en', "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updated_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP WITH TIME ZONE, CONSTRAINT "uq_users_provider_social_id" UNIQUE ("provider", "social_id"), CONSTRAINT "uq_users_email" UNIQUE ("email"), CONSTRAINT "chk_users_preferred_language_nonblank" CHECK (length(btrim(preferred_language)) > 0), CONSTRAINT "chk_users_failed_login_attempts" CHECK (failed_login_attempts >= 0), CONSTRAINT "chk_users_status" CHECK (status IN ('active', 'inactive', 'suspended')), CONSTRAINT "chk_users_google_social_id" CHECK (provider <> 'google' OR (social_id IS NOT NULL AND length(btrim(social_id)) > 0)), CONSTRAINT "chk_users_provider" CHECK (provider IN ('email', 'google')), CONSTRAINT "chk_users_last_name_nonblank" CHECK (length(btrim(last_name)) > 0), CONSTRAINT "chk_users_first_name_nonblank" CHECK (length(btrim(first_name)) > 0), CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "user_roles" ("user_id" uuid NOT NULL, "role_id" uuid NOT NULL, "created_at" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), CONSTRAINT "PK_23ed6f04fe43066df08379fd034" PRIMARY KEY ("user_id", "role_id"))`);
        await queryRunner.query(`CREATE INDEX "idx_user_roles_role_id" ON "user_roles"  ("role_id") `);
        await queryRunner.query(`ALTER TABLE "user_roles" ADD CONSTRAINT "fk_user_roles_user" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE RESTRICT`);
        await queryRunner.query(`ALTER TABLE "user_roles" ADD CONSTRAINT "fk_user_roles_role" FOREIGN KEY ("role_id") REFERENCES "roles"("id") ON DELETE RESTRICT ON UPDATE RESTRICT`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user_roles" DROP CONSTRAINT "fk_user_roles_role"`);
        await queryRunner.query(`ALTER TABLE "user_roles" DROP CONSTRAINT "fk_user_roles_user"`);
        await queryRunner.query(`DROP INDEX "public"."idx_user_roles_role_id"`);
        await queryRunner.query(`DROP TABLE "user_roles"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TABLE "roles"`);
    }

}
