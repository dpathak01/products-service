import type { StringValue } from 'ms';
import { env } from './env.js';

export const jwtConfig = {
  accessSecret: env.jwtAccessSecret,
  refreshSecret: env.jwtRefreshSecret,

  // 👇 IMPORTANT: correct typing
  accessExpires: env.jwtAccessExpires as StringValue | number,
  refreshExpires: env.jwtRefreshExpires as StringValue | number
};
