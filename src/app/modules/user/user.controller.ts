import { NextFunction, Request, Response } from "express";
import { userService } from "./user.service";
import status from "http-status";

const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = req.body;

    const result = await userService.registerUser(user);

    res.status(status.OK).json({
      success: true,
      message: "user is created",
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

export const userController = {
  registerUser,
};
