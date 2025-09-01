// src/Controllers/posts.controller.ts
import { Request, Response } from "express";
import { z } from "zod";

import Post from "../Models/Post";
import Comment from "../Models/Comment";
import Like from "../Models/Like";
import { asyncHandler } from "../Services/asyncHandler";
import { ok, fail } from "../Services/api";
import { slugify } from "../Services/slug";

// ✅ Import PubSub
import { pubsub, POST_ADDED } from "../graphql/pubsub";

const createSchema = z.object({
  body: z.object({
    title: z.string().min(3),
    content: z.string().min(1),
    tags: z.array(z.string()).optional(),
    image: z.string().url().optional(),
    published: z.boolean().optional(),
    category: z.string().optional(),
  }),
});

export const createPost = asyncHandler(async (req: Request, res: Response) => {
  const { title, content, tags = [], image, published = true, category } =
    createSchema.parse({ body: req.body }).body;

  const slug = slugify(`${title}-${Date.now()}`).toLowerCase();
  const post = await Post.create({
    author: (req as any).user.sub,
    title,
    slug,
    content,
    tags,
    image,
    category,
    published,
  });

  // ✅ Publish GraphQL Subscription Event
  await pubsub.publish(POST_ADDED, { postAdded: post });
  res.status(201).json(ok(post));
});

export const getPostBySlug = asyncHandler(async (req: Request, res: Response) => {
  const post = await Post.findOne({ slug: req.params.slug }).populate(
    "author",
    "name avatarUrl role"
  );

  if (!post) return res.status(404).json(fail("Post not found"));
  res.json(ok(post));
});

export const listPosts = asyncHandler(async (req: Request, res: Response) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Number(req.query.limit) || 10);
  const skip = (page - 1) * limit;

  const q: any = {};
  if (req.query.tag) q.tags = req.query.tag;
  if (req.query.author) q.author = req.query.author;
  if (req.query.category) q.category = req.query.category;
  if (req.query.published !== undefined)
    q.published = req.query.published === "true";

  if (req.query.title) {
    q.title = { $regex: req.query.title as string, $options: "i" };
  }

  const [items, total] = await Promise.all([
    Post.find(q)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("title slug content image category tags published createdAt updatedAt"),
    Post.countDocuments(q),
  ]);

  res.json(ok({ items, page, total, pages: Math.ceil(total / limit) }));
});

const updateSchema = z.object({
  body: z.object({
    title: z.string().min(3).optional(),
    content: z.string().min(1).optional(),
    image: z.string().url().optional(),
  }),
});

export const updatePost = asyncHandler(async (req: Request, res: Response) => {
  const data = updateSchema.parse({ body: req.body }).body;

  // 🟢 Use slug
  const post = await Post.findOne({ slug: req.params.slug });

  if (!post) return res.status(404).json(fail("Post not found"));

  // 🔒 Only admin can update
  const isAdmin = (req as any).user.role === "admin";
  if (!isAdmin) return res.status(403).json(fail("Only admins can update posts"));

  // 🔹 Regenerate slug if title is updated
  if (data.title) {
    post.slug = slugify(`${data.title}-${Date.now()}`).toLowerCase();
  }

  Object.assign(post, data);
  await post.save();

  // ✅ Notify subscribers
  await pubsub.publish(POST_ADDED, { postAdded: post });

  res.json(ok(post));
});

export const deletePost = asyncHandler(async (req: Request, res: Response) => {
  // 🔹 Delete by _id, not slug
  const post = await Post.findById(req.params.postId);
  if (!post) return res.status(404).json(fail("Post not found"));

  const isOwner = post.author.toString() === (req as any).user.sub;
  const isAdmin = (req as any).user.role === "admin";

  if (!isOwner && !isAdmin) return res.status(403).json(fail("Forbidden"));

  await Comment.deleteMany({ post: post._id });
  await Like.deleteMany({ post: post._id });
  await post.deleteOne();

  res.json(ok({}));
});

