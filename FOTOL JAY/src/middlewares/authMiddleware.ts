import { Request, Response, NextFunction } from 'express';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (!(req as any).isAuthenticated && !(req as any).user) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  // Ensure user is attached to request
  if (!(req as any).user && (req as any).session?.user) {
    (req as any).user = (req as any).session.user;
  }
  next();
};
