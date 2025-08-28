// src/Routes/user.routes.ts
import { Router } from "express";
import { me, listUsers, setUserRole, setUserStatus } from "../Controllers/users.controller";
import { authRequired } from "../Middlewares/auth";
import { requireAdmin } from "../Middlewares/requireRole";

const r = Router();
r.get("/me", authRequired, me);

// admin panel:
r.get("/", authRequired, requireAdmin, listUsers);
r.patch("/:userId/role", authRequired, requireAdmin, setUserRole);
r.patch("/:userId/status", authRequired, requireAdmin, setUserStatus);

export default r;
