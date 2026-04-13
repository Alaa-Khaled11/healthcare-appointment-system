export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  id?: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  active?: boolean;
}