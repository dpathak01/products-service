import { UserModel } from './auth.model.js';
import { hashPassword, comparePassword } from '../../utils/password.js';
import {
  generateAccessToken,
  generateRefreshToken
} from '../../utils/token.js';
import type { JwtPayload } from './auth.types.js';

interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export class AuthService {
  static async register(
    email: string,
    password: string
  ): Promise<{ id: string; email: string }> {
    const exists = await UserModel.findOne({ email }).lean();
    if (exists) {
      throw new Error('Email already exists');
    }

    const user = await UserModel.create({
      email,
      passwordHash: await hashPassword(password)
    });

    return {
      id: user.id,
      email: user.email
    };
  }

  static async login(
    email: string,
    password: string
  ): Promise<AuthTokens> {
    const user = await UserModel.findOne({ email });
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const valid = await comparePassword(password, user.passwordHash);
    if (!valid) {
      throw new Error('Invalid credentials');
    }

    const payload: JwtPayload = {
      sub: user.id,
      role: user.role
    };

    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(user.id);

    user.refreshToken = refreshToken;
    await user.save();

    return { accessToken, refreshToken };
  }
}
