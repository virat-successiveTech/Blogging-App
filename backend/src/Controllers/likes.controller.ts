import { Request, Response } from "express";
import Post from "../Models/Post";
import Like from "../Models/Like";
import { asyncHandler } from "../Services/asyncHandler";

export const toggleLike = asyncHandler(async (req: Request, res: Response) => {
  const post = await Post.findById(req.params.postId);
  if (!post) {
    return res.status(404).json({ success: false, message: "Post not found" });
  }

  const userId = (req as any).user.sub;
  const existing = await Like.findOne({ post: post._id, user: userId });

  if (existing) {
    await existing.deleteOne();
    await Post.updateOne({ _id: post._id }, { $inc: { likesCount: -1 } });
    return res.json({
      success: true,
      liked: false,
      totalLikes: post.likesCount - 1,
    });
  } else {
    await Like.create({ post: post._id, user: userId });
    await Post.updateOne({ _id: post._id }, { $inc: { likesCount: 1 } });
    return res.json({
      success: true,
      liked: true,
      totalLikes: post.likesCount + 1,
    });
  }
});

export const getLikeStatus = asyncHandler(async (req: Request, res: Response) => {
  const post = await Post.findById(req.params.postId);
  if (!post) {
    return res.status(404).json({ success: false, message: "Post not found" });
  }

  const userId = (req as any).user.sub;
  const existing = await Like.findOne({ post: post._id, user: userId });

  return res.json({
    success: true,
    liked: !!existing,
    totalLikes: post.likesCount,
  });
});
