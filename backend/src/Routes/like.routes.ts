import { Router } from "express";
import { authRequired } from "../Middlewares/auth";
import { toggleLike, getLikeStatus } from "../Controllers/likes.controller";

const r = Router();

r.post("/:postId", authRequired, toggleLike);
r.get("/:postId/status", authRequired, getLikeStatus);

export default r;
