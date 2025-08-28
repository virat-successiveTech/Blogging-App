// src/Controllers/likes.controller.ts
import { Request, Response } from "express";

import Like from "../Models/Like";
import Post from "../Models/Post";
import { asyncHandler } from "../Services/asyncHandler";
import { ok, fail } from "../Services/api";

export const toggleLike = asyncHandler(async (req: Request, res: Response) => {
  const post = await Post.findById(req.params.postId);
  if (!post) return res.status(404).json(fail("Post not found"));

  const userId = (req as any).user.sub; // later we’ll type this properly

  const existing = await Like.findOne({ post: post._id, user: userId });

  if (existing) {
    await existing.deleteOne();
    await Post.updateOne({ _id: post._id }, { $inc: { likesCount: -1 } });
    return res.json(ok({ liked: false }));
  } else {
    await Like.create({ post: post._id, user: userId });
    await Post.updateOne({ _id: post._id }, { $inc: { likesCount: 1 } });
    return res.json(ok({ liked: true }));
  }
});
