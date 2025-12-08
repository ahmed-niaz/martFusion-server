import { NextFunction, Request, Response } from "express";
import z from "zod";

// middleware basic
const validateRequest = (schema: z.ZodSchema) => {
  const value = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await schema.parseAsync({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (e) {
      next(e);
    }
  };

  return value;
};

export default validateRequest;
