import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

// 1. Token Check Karne Wala Function
export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: "NO TOKEN // AUTHORIZATION DENIED" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string; role: string; [key: string]: any };
    req.user = decoded; 
    next();
  } catch (err) {
    res.status(401).json({ msg: "TOKEN INVALID // ACCESS DENIED" });
  }
};

// 2. Any Admin Level Check (Admin, Sub-Owner, Developer)
export const anyAdminLevel = (req: Request, res: Response, next: NextFunction) => {
  const roles = ['admin', 'owner', 'sub-owner', 'developer'];
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ msg: "PROTOCOL ERROR // ADMIN PRIVILEGES REQUIRED" });
  }
  next();
};

// 3. Owner Level Check (Sub-Owner, Developer)
export const ownerOnly = (req: Request, res: Response, next: NextFunction) => {
  const roles = ['owner', 'sub-owner', 'developer'];
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ msg: "PROTOCOL ERROR // OWNER PRIVILEGES REQUIRED" });
  }
  next();
};