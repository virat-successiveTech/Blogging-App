// src/Middlewares/auth.ts
import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { env } from "../Services/env";

export type JWTPayload = { sub: string; role: "user" | "admin" };

export const authOptional = (req: Request, _res: Response, next: NextFunction) => {
  const token = req.cookies?.access_token;
  if (token) {
    try { (req as any).user = jwt.verify(token, env.JWT_ACCESS_SECRET) as JWTPayload; } catch {}
  }
  next();
};

export const authRequired = (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies?.access_token;
  if (!token) return res.status(401).json({ success:false, error:{ message:"Unauthorized" }});
  try {
    (req as any).user = jwt.verify(token, env.JWT_ACCESS_SECRET) as JWTPayload;
    next();
  } catch {
    return res.status(401).json({ success:false, error:{ message:"Invalid or expired token" }});
  }
};
