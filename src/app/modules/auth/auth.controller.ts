import { NextFunction, Request, Response } from "express";
import { authService } from "./auth.service";

const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userData = await req.body;
    const result = await authService.loginUser(userData);
    res.json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

export const authController = {
  loginUser,
};
