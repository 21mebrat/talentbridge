export enum RoleCode {
  Student = 'student',
  Employer = 'employer',
  Admin = 'admin',
}

export class Role {
  id!: string;
  code!: RoleCode;
  name!: string;
}