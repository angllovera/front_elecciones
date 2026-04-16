export type UserRole = 'admin' | 'votante';

export interface AuthUser {
  id: number;
  nombres: string;
  apellidos: string;
  email?: string | null;
  carnet?: string | null;
  role: UserRole;
}

export interface AuthResponse {
  message: string;
  access_token: string;
  user: AuthUser;
}