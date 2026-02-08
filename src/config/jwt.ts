import { env } from './env.js';

export const jwtConfig = {
  accessSecret: env.JWT_ACCESS_SECRET
};
