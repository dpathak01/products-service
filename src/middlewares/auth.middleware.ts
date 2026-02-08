import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';
import { jwtConfig } from '../config/jwt.js';

export interface JwtPayload {
  sub: string;
  role: 'USER' | 'ADMIN';
}

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.sendStatus(401);

  try {
    req.user = jwt.verify(token, jwtConfig.accessSecret) as JwtPayload;
    next();
  } catch {
    res.sendStatus(401);
  }
};
