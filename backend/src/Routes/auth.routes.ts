// src/Routes/auth.routes.ts
import { Router } from "express";
import { register, login, refreshToken, logout } from "../Controllers/auth.controller";

const r = Router();
r.post("/register", register);
r.post("/login", login);
r.post("/refresh", refreshToken);
r.post("/logout", logout);

export default r;
