import { Request, Response } from 'express';
import { prisma } from '../index';

export class AdminController {
  static async getAllUsers(req: Request, res: Response) {
    try {
      const users = await prisma.user.findMany({
        select: { id: true, name: true, email: true, role: true, createdAt: true },
      });
      res.json({ users });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  static async updateUserRole(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { role } = req.body;
      const validRoles = ['STANDARD', 'VIP', 'MODERATOR', 'ADMIN'];
      if (!validRoles.includes(role)) {
        return res.status(400).json({ error: 'Invalid role' });
      }
      const user = await prisma.user.update({
        where: { id },
        data: { role },
      });
      res.json({ user });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}
