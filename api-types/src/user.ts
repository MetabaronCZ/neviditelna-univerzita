export type UserRole = 'admin';

export interface UserData {
  readonly name: string;
  readonly role: UserRole;
}
