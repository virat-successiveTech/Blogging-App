// src/Controllers/comments.controller.ts
import { z } from "zod";
import { Request, Response } from "express";

import Comment from "../Models/Comment";
import Post from "../Models/Post";
import { asyncHandler } from "../Services/asyncHandler";
import { ok, fail } from "../Services/api";

// ================== Schemas ==================
const addSchema = z.object({
  body: z.object({
    content: z.string().min(1)
  })
});

const editSchema = z.object({
  body: z.object({
    content: z.string().min(1)
  })
});

// ================== Controllers ==================
export const addComment = asyncHandler(async (req: Request, res: Response) => {
  const { content } = addSchema.parse({ body: req.body }).body;
  const post = await Post.findById(req.params.postId);
  if (!post) return res.status(404).json(fail("Post not found"));

  let comment = await Comment.create({
    post: post._id,
    author: (req as any).user.sub, // keep `as any` until we extend Request type
    content
  });
  comment = await comment.populate("author");

  await Post.updateOne({ _id: post._id }, { $inc: { commentsCount: 1 } });
  res.status(201).json(ok(comment));
});

export const listComments = asyncHandler(async (req: Request, res: Response) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Number(req.query.limit) || 20);
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Comment.find({ post: req.params.postId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("author", "name avatarUrl"),
    Comment.countDocuments({ post: req.params.postId })
  ]);

  res.json(ok({ items, page, total, pages: Math.ceil(total / limit) }));
});

export const editComment = asyncHandler(async (req: Request, res: Response) => {
  const { content } = editSchema.parse({ body: req.body }).body;
  const comment = await Comment.findById(req.params.commentId);
  if (!comment) return res.status(404).json(fail("Comment not found"));

  const me = (req as any).user;
  if (comment.author.toString() !== me.sub && me.role !== "admin")
    return res.status(403).json(fail("Forbidden"));

  comment.content = content;
  await comment.save();

  res.json(ok(comment));
});

export const deleteComment = asyncHandler(async (req: Request, res: Response) => {
  const comment = await Comment.findById(req.params.commentId);
  if (!comment) return res.status(404).json(fail("Comment not found"));

  const me = (req as any).user;
  if (comment.author.toString() !== me.sub && me.role !== "admin")
    return res.status(403).json(fail("Forbidden"));

  await comment.deleteOne();
  await Post.updateOne({ _id: comment.post }, { $inc: { commentsCount: -1 } });

  res.json(ok({}));
});

