// src/modules/auth/auth.types.ts
export type Role = 'USER' | 'ADMIN';

export interface JwtPayload {
  sub: string;
  role: Role;
}
