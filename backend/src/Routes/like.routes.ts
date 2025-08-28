// src/Routes/like.routes.ts
import { Router } from "express";
import { authRequired } from "../Middlewares/auth";
import { toggleLike } from "../Controllers/likes.controller";

const r = Router();
r.post("/:postId/toggle", authRequired, toggleLike);

export default r;
