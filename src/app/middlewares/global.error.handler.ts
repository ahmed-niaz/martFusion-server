import { NextFunction, Request, Response } from "express";

export const globalErrorHandler = (
  e: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const statusCode = e.statusCode || 500;
  const message = e.message || "Something went wrong 🌏";

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && {
      error: e,
      stack: e.stack?.split("\n").map((line: string) => line.trim()),
    }),
  });
};
