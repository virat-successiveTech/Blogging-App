// src/Models/RefreshToken.ts
import { Schema, model, Types } from "mongoose";

const RefreshTokenSchema = new Schema({
  user: { type: Types.ObjectId, ref: "User", required: true, index: true },
  jti: { type: String, required: true, unique: true, index: true },
  revoked: { type: Boolean, default: false },
  userAgent: { type: String },
  ip: { type: String }
}, { timestamps: true });

export default model("RefreshToken", RefreshTokenSchema);
