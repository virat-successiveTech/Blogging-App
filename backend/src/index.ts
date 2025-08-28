// src/index.ts
import dotenv from "dotenv";
dotenv.config();

import express from "express";

import mongoose from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import xss from "xss-clean";

import { env } from "./Services/env";
import { allRoutes } from "./Routes/allRoutes";
import { notFound,errorHandler } from "./Middlewares/errorHandler";



const app = express();

// security & parsers
app.use(helmet());
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(morgan("dev"));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(xss());

// basic rate limit
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

// health
app.get("/health", (_req, res) => res.json({ ok: true }));

// routes
app.use("/api", allRoutes);

// errors
app.use(notFound);
app.use(errorHandler);

// boot
(async () => {
  await mongoose.connect(env.MONGO_URI);
  console.log("✅ Mongo connected");
  app.listen(env.PORT, () => console.log(`🚀 API on http://localhost:${env.PORT}`));
})();
