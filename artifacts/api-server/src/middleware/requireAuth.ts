import type { Request, Response, NextFunction } from "express";
import { verifyToken, type JWTPayload } from "../routes/auth";

declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload;
    }
  }
}

export function requireAuth(roles?: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const auth = req.headers["authorization"];
    if (!auth?.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    const payload = verifyToken(auth.slice(7));
    if (!payload) {
      return res.status(401).json({ error: "Invalid token" });
    }
    if (roles && !roles.includes(payload.role)) {
      return res.status(403).json({ error: "Forbidden" });
    }
    req.user = payload;
    return next();
  };
}
