import { NextFunction, Request, Response } from "express";
import z from "zod";

// middleware basic
const validateRequest = (schema: z.ZodSchema) => {
  const value = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync(req.body);
      next();
    } catch (e) {
      next(e);
    }
  };

  return value;
};

export default validateRequest;
