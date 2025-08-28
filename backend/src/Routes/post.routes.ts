// src/Routes/post.routes.ts
import { Router } from "express";
import { authOptional, authRequired } from "../Middlewares/auth";
import { createPost, getPostBySlug, listPosts, updatePost, deletePost } from "../Controllers/posts.controller";

const r = Router();

r.get("/", authOptional, listPosts);
r.get("/:slug", authOptional, getPostBySlug);
r.post("/", authRequired, createPost);
r.patch("/:postId", authRequired, updatePost);
r.delete("/:postId", authRequired, deletePost);


export default r;
