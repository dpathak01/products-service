import type { Request, Response } from 'express';
import { AuthService } from './auth.service.js';

export class AuthController {
  static register = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const user = await AuthService.register(email, password);

    res.status(201).json({
      id: user.id,
      email: user.email
    });
  };

  static login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    const tokens = await AuthService.login(email, password);

    res.status(200).json(tokens);
  };
}
