import jwt from 'jsonwebtoken';
import type { SignOptions } from 'jsonwebtoken';
import { jwtConfig } from '../config/jwt.js';
import type { JwtPayload } from '../modules/auth/auth.types.js';

const ISSUER = 'auth-service';

/**
 * Generate short-lived access token
 */
export const generateAccessToken = (payload: JwtPayload): string => {
  const options: SignOptions = {
    expiresIn: jwtConfig.accessExpires,
    issuer: ISSUER,
    audience: 'access'
  };

  return jwt.sign(payload, jwtConfig.accessSecret, options);
};

/**
 * Generate long-lived refresh token
 * (minimal payload by design)
 */
export const generateRefreshToken = (userId: string): string => {
  const options: SignOptions = {
    expiresIn: jwtConfig.refreshExpires,
    issuer: ISSUER,
    audience: 'refresh'
  };

  return jwt.sign({ sub: userId }, jwtConfig.refreshSecret, options);
};
