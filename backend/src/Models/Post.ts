// src/Models/Post.ts
import { Schema, model, Types } from "mongoose";

const PostSchema = new Schema({
  author: { type: Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, index: true },
  content: { type: String, required: true },
  tags: [{ type: String, index: true }],
  image: { type: String },
  published: { type: Boolean, default: true, index: true },
  likesCount: { type: Number, default: 0 },
  commentsCount: { type: Number, default: 0 },
  category: { type: String, index: true },
}, { timestamps: true });

export default model("Post", PostSchema);
