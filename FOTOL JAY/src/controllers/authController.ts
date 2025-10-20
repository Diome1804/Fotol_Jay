import { Request, Response } from 'express';
import { AuthService } from '../services/authService';

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const user = await AuthService.register(req.body);
      res.status(201).json({ user });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async login(req: Request, res: Response) {
    try {
      const user = await AuthService.login(req.body.email, req.body.password);
      (req as any).login(user, (err: any) => {
        if (err) return res.status(500).json({ error: 'Login failed' });
        res.json({ user });
      });
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  }

  static logout(req: Request, res: Response) {
    (req as any).logout(() => {
      res.json({ message: 'Logged out' });
    });
  }

  static googleCallback(req: Request, res: Response) {
    res.redirect('/dashboard'); // Or send token
  }
}
