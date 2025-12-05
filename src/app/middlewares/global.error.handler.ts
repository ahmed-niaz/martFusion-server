import { NextFunction, Request, Response } from "express";

export const globalErrorHandler = (
  e: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  let statusCode = 500;
  const message = e?.massage || "something went wrong 🌏";
  return res.status(statusCode).json({
    success: false,
    message,
    error: e,
  });
};
