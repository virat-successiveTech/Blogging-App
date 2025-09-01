// src/Models/Comment.ts
import mongoose, { Schema, model, Types } from "mongoose";

const CommentSchema = new Schema({
  post: { type: Types.ObjectId, ref: "Post", required: true, index: true },
  author: { type: mongoose.Schema.ObjectId, ref: "User", required: true, index: true },
  content: { type: String, required: true, trim: true }
}, { timestamps: true });

export default model("Comment", CommentSchema);
