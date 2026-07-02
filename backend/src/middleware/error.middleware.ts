import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error("🔴 Express Error caught in middleware:", err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "An unexpected server error occurred";

  res.status(statusCode).json({
    error: message,
    stack: process.env.NODE_ENV !== "production" ? err.stack : undefined,
  });
};
