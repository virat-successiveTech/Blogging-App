// src/Middlewares/errorHandler.ts
import { Request, Response, NextFunction } from "express";

export const notFound = (_: Request, res: Response) =>
  res.status(404).json({ success: false, error: { message: "Route not found" }});

export const errorHandler = (err: any, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ success: false, error: { message: err.message || "Internal Server Error" }});
};
