// src/Routes/allRoutes.ts
import { Router } from "express";
import authRoutes from "./auth.routes";
import userRoutes from "./user.routes";
import postRoutes from "./post.routes";
import commentRoutes from "./comment.routes";
import likeRoutes from "./like.routes";

export const allRoutes = Router();

allRoutes.use("/auth", authRoutes);
allRoutes.use("/users", userRoutes);
allRoutes.use("/posts", postRoutes);
allRoutes.use("/comments", commentRoutes);
allRoutes.use("/likes", likeRoutes);
