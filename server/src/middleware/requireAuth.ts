import { Request, Response, NextFunction } from 'express';

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next();
}

export function requireCoach(req: Request, res: Response, next: NextFunction) {
  if (!req.session.userId) {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  if (req.session.userRole !== 'coach') {
    return res.status(403).json({ error: 'Forbidden: coach only' });
  }
  next();
}

// Extend express-session types
declare module 'express-session' {
  interface SessionData {
    userId: number;
    userRole: 'coach' | 'athlete';
  }
}
