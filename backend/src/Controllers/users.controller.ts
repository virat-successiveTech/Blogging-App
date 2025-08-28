// src/Controllers/users.controller.ts
import { Request, Response } from "express";
import { z } from "zod";

import User from "../Models/User";
import { asyncHandler } from "../Services/asyncHandler";
import { ok, fail } from "../Services/api";

export const me = asyncHandler(async (req: Request, res: Response) => {
  const user = (req as any).user;
  const found = await User.findById(user.sub).select(
    "name email role status avatarUrl createdAt updatedAt"
  );
  res.json(ok(found));
});

export const listUsers = asyncHandler(async (req: Request, res: Response) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Number(req.query.limit) || 20);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    User.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("-password"),
    User.countDocuments()
  ]);

  res.json(ok({ items, page, total, pages: Math.ceil(total / limit) }));
});

const patchRoleSchema = z.object({
  body: z.object({ role: z.enum(["user", "admin"]) })
});

export const setUserRole = asyncHandler(async (req: Request, res: Response) => {
  const { role } = patchRoleSchema.parse({ body: req.body }).body;

  const user = await User.findByIdAndUpdate(
    req.params.userId,
    { role },
    { new: true }
  ).select("-password");

  if (!user) return res.status(404).json(fail("User not found"));
  res.json(ok(user));
});

const patchStatusSchema = z.object({
  body: z.object({ status: z.enum(["active", "banned"]) })
});

export const setUserStatus = asyncHandler(async (req: Request, res: Response) => {
  const { status } = patchStatusSchema.parse({ body: req.body }).body;

  const user = await User.findByIdAndUpdate(
    req.params.userId,
    { status },
    { new: true }
  ).select("-password");

  if (!user) return res.status(404).json(fail("User not found"));
  res.json(ok(user));
});
