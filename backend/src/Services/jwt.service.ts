// src/Services/jwt.service.ts
import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import { env } from "./env";
import { randomUUID } from "crypto";

// Access token
export const signAccessToken = (sub: string, role: "user" | "admin") => {
  const token= jwt.sign(
    { sub, role },
    env.JWT_ACCESS_SECRET as string,
    { expiresIn: env.ACCESS_TOKEN_TTL } as SignOptions
  );
  console.log(token);

  return token;
};

// Refresh token
export const signRefreshToken = (sub: string, jti: string) => {
  return jwt.sign(
    { sub, jti },
    env.JWT_REFRESH_SECRET as string,
    { expiresIn: env.REFRESH_TOKEN_TTL } as SignOptions
  );
};

// Generate unique JTI (JWT ID)
export const newJti = (): string => randomUUID();
