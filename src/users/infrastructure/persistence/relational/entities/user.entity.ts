import {
    Check,
    Column,
    CreateDateColumn,
    Entity,
    PrimaryColumn,
    Unique,
    UpdateDateColumn,
} from 'typeorm';

import {
    Gender,
    UserProvider,
    UserStatus,
} from '../../../../domain/user.js';

@Entity({ name: 'users' })
@Unique('uq_users_email', ['email'])
@Unique('uq_users_provider_social_id', ['provider', 'socialId'])
@Check(
    'chk_users_first_name_nonblank',
    "length(btrim(first_name)) > 0",
)
@Check(
    'chk_users_last_name_nonblank',
    "length(btrim(last_name)) > 0",
)
@Check(
    'chk_users_provider',
    "provider IN ('email', 'google')",
)
@Check(
    'chk_users_google_social_id',
    "provider <> 'google' OR " +
    "(social_id IS NOT NULL AND length(btrim(social_id)) > 0)",
)
@Check(
    'chk_users_status',
    "status IN ('active', 'inactive', 'suspended')",
)
@Check(
    'chk_users_failed_login_attempts',
    'failed_login_attempts >= 0',
)
@Check(
    'chk_users_preferred_language_nonblank',
    'length(btrim(preferred_language)) > 0',
)
export class UserEntity {
    @PrimaryColumn({
        type: 'uuid',
        default: () => 'gen_random_uuid()',
    })
    id!: string;

    @Column({
        name: 'first_name',
        type: 'varchar',
        length: 100,
    })
    firstName!: string;

    @Column({
        name: 'last_name',
        type: 'varchar',
        length: 100,
    })
    lastName!: string;

    @Column({ type: 'citext' })
    email!: string;

    @Column({
        type: 'varchar',
        length: 20,
        nullable: true,
    })
    phone!: string | null;

    @Column({
        type: 'text',
        default: UserProvider.Email,
    })
    provider!: UserProvider;

    @Column({
        name: 'social_id',
        type: 'text',
        nullable: true,
    })
    socialId!: string | null;

    @Column({
        name: 'password_hash',
        type: 'text',
        nullable: true,
        select: false,
    })
    passwordHash!: string | null;

    @Column({
        type: 'text',
        nullable: true,
    })
    gender!: Gender | null;

    @Column({
        name: 'avatar_file_id',
        type: 'uuid',
        nullable: true,
    })
    avatarFileId!: string | null;

    @Column({
        name: 'email_verified_at',
        type: 'timestamptz',
        nullable: true,
    })
    emailVerifiedAt!: Date | null;

    @Column({
        name: 'last_login_at',
        type: 'timestamptz',
        nullable: true,
    })
    lastLoginAt!: Date | null;

    @Column({
        type: 'text',
        default: UserStatus.Active,
    })
    status!: UserStatus;

    @Column({
        name: 'failed_login_attempts',
        type: 'integer',
        default: 0,
    })
    failedLoginAttempts!: number;

    @Column({
        name: 'locked_until',
        type: 'timestamptz',
        nullable: true,
    })
    lockedUntil!: Date | null;

    @Column({
        name: 'preferred_language',
        type: 'varchar',
        length: 10,
        default: 'en',
    })
    preferredLanguage!: string;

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

    @Column({
        name: 'deleted_at',
        type: 'timestamptz',
        nullable: true,
    })
    deletedAt!: Date | null;
}