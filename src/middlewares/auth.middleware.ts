import jwt from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';
import { jwtConfig } from '../config/jwt.js';
import type { JwtPayload } from '../modules/auth/auth.types.js';

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.split(' ')[1]
    : undefined;

  if (!token) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const decoded = jwt.verify(
      token,
      jwtConfig.accessSecret
    ) as JwtPayload;

    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
