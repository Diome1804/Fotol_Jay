import { Request, Response, NextFunction } from 'express';

export const moderatorMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (!req.user || ((req.user as any).role !== 'MODERATOR' && (req.user as any).role !== 'ADMIN')) {
    return res.status(403).json({ message: 'Access denied. Moderator or Admin role required.' });
  }
  next();
};
