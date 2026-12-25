export enum UserProvider {
    Email = 'email',
    Google = 'google',
}

export enum UserStatus {
    Active = 'active',
    Inactive = 'inactive',
    Suspended = 'suspended',
}

export enum Gender {
    Male = "male",
    Female = "female"
}

export class User {
    id!: string;

    firstName!: string;
    lastName!: string;
    email!: string;
    phone!: string | null;

    provider!: UserProvider;
    socialId!: string | null;
    passwordHash!: string | null;

    gender!: Gender | null;
    avatarFileId!: string | null;

    emailVerifiedAt!: Date | null;
    lastLoginAt!: Date | null;

    status!: UserStatus;
    failedLoginAttempts!: number;
    lockedUntil!: Date | null;

    preferredLanguage!: string;

    createdAt!: Date;
    updatedAt!: Date;
    deletedAt!: Date | null;
}