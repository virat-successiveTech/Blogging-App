// src/Middlewares/validate.ts
import { AnyZodObject } from "zod";
import { Request, Response, NextFunction } from "express";

export const validate =
  (schema: AnyZodObject) =>
  (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse({ body: req.body, params: req.params, query: req.query });
    if (!parsed.success) {
      return res.status(400).json({
        success: false,
        error: { message: "Validation failed", details: parsed.error.flatten() }
      });
    }
    req.body = parsed.data.body;
    req.params = parsed.data.params as any;
    req.query = parsed.data.query as any;
    next();
  };
