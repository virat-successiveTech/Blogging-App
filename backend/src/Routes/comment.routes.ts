// src/Routes/comment.routes.ts
import { Router } from "express";
import { authRequired } from "../Middlewares/auth";
import { addComment, listComments, editComment, deleteComment } from "../Controllers/comments.controller";

const r = Router();

r.get("/:postId", listComments);
r.post("/:postId", authRequired, addComment);
r.patch("/:commentId", authRequired, editComment);
r.delete("/:commentId", authRequired, deleteComment);

export default r;
