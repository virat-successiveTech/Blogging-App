// src/Controllers/auth.controller.ts
import { z } from "zod";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

import User from "../Models/User";
import RefreshToken from "../Models/RefreshToken";
import { asyncHandler } from "../Services/asyncHandler";
import { fail, ok } from "../Services/api";
import { signAccessToken, signRefreshToken, newJti } from "../Services/jwt.service";
import { env } from "../Services/env";

// ================== Schemas ==================
const registerSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(80),
    email: z.string().email(),
    password: z.string().min(8),
    role: z.enum(["user", "admin"]).optional(),
    avatarUrl: z.string().url().optional()
  })
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(8)
  })
});

// ================== Controllers ==================
export const register = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password ,role,avatarUrl} = registerSchema.parse({ body: req.body }).body;
  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json(fail("Email already registered"));

  const user = await User.create({ name, email, password , role , avatarUrl});

  const jti = newJti();
  await RefreshToken.create({
    user: user._id,
    jti,
    userAgent: req.headers["user-agent"],
    ip: req.ip
  });

  const access = signAccessToken(user.id, user.role);
  const refresh = signRefreshToken(user.id, jti);

  res
    .cookie("access_token", access, {
      httpOnly: true,
      sameSite: "lax",
      secure: env.COOKIE_SECURE,
      domain: env.COOKIE_DOMAIN,
      maxAge: 1000 * 60 * 60 // 1h
    })
    .cookie("refresh_token", refresh, {
      httpOnly: true,
      sameSite: "lax",
      secure: env.COOKIE_SECURE,
      domain: env.COOKIE_DOMAIN,
      maxAge: 1000 * 60 * 60 * 24 * 7
    })
    .status(201)
    .json(ok({ user: { id: user.id, name: user.name, email: user.email, role: user.role } }));
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { email, password } = loginSchema.parse({ body: req.body }).body;
  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await (user as any).comparePassword(password)))
    return res.status(401).json(fail("Invalid credentials"));
  if (user.status === "banned") return res.status(403).json(fail("User is banned"));

  const jti = newJti();
  await RefreshToken.create({
    user: user._id,
    jti,
    userAgent: req.headers["user-agent"],
    ip: req.ip
  });

  const access = signAccessToken(user.id, user.role);
  const refresh = signRefreshToken(user.id, jti);

  res
    .cookie("access_token", access, {
      httpOnly: true,
      sameSite: "lax",
      secure: env.COOKIE_SECURE,
      domain: env.COOKIE_DOMAIN
    })
    .cookie("refresh_token", refresh, {
      httpOnly: true,
      sameSite: "lax",
      secure: env.COOKIE_SECURE,
      domain: env.COOKIE_DOMAIN
    })
    .json(ok({ user: { id: user.id, name: user.name, email: user.email, role: user.role } }));
});

export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  const token = req.cookies?.refresh_token;
  if (!token) return res.status(401).json(fail("Missing refresh token"));

  try {
    const payload = jwt.verify(token, env.JWT_REFRESH_SECRET) as { sub: string; jti: string };
    const saved = await RefreshToken.findOne({ jti: payload.jti, user: payload.sub });
    if (!saved || saved.revoked) return res.status(401).json(fail("Refresh token invalid"));

    // rotate token
    await RefreshToken.deleteOne({ _id: saved._id });
    const jti = newJti();
    await RefreshToken.create({
      user: payload.sub,
      jti,
      userAgent: req.headers["user-agent"],
      ip: req.ip
    });

    const access = signAccessToken(payload.sub, (req as any).user?.role ?? "user");
    const refresh = signRefreshToken(payload.sub, jti);

    res
      .cookie("access_token", access, {
        httpOnly: true,
        sameSite: "lax",
        secure: env.COOKIE_SECURE,
        domain: env.COOKIE_DOMAIN
      })
      .cookie("refresh_token", refresh, {
        httpOnly: true,
        sameSite: "lax",
        secure: env.COOKIE_SECURE,
        domain: env.COOKIE_DOMAIN
      })
      .json(ok({}));
  } catch {
    return res.status(401).json(fail("Refresh token expired/invalid"));
  }
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  const token = req.cookies?.refresh_token;
  if (token) {
    try {
      const payload = jwt.verify(token, env.JWT_REFRESH_SECRET) as { sub: string; jti: string };
      await RefreshToken.updateOne({ jti: payload.jti }, { $set: { revoked: true } });
    } catch {
      // ignore
    }
  }

  res
    .clearCookie("access_token", { domain: env.COOKIE_DOMAIN })
    .clearCookie("refresh_token", { domain: env.COOKIE_DOMAIN })
    .json(ok({}));
});
