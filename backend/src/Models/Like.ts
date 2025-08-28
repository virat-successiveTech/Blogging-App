// src/Models/Like.ts
import { Schema, model, Types } from "mongoose";

const LikeSchema = new Schema({
  post: { type: Types.ObjectId, ref: "Post", required: true, index: true },
  user: { type: Types.ObjectId, ref: "User", required: true, index: true }
}, { timestamps: true });

LikeSchema.index({ post: 1, user: 1 }, { unique: true }); // one like per user/post

export default model("Like", LikeSchema);
