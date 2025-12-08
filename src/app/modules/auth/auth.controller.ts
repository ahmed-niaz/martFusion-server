import { NextFunction, Request, Response } from "express";
import { authService } from "./auth.service";
import status from "http-status";
import { sendResponse } from "../../utils/send.response";

const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userData = await req.body;
    const result = await authService.loginUser(userData);

    // res.status(status.OK).json({
    //   success: true,
    //   message: "Login successful",
    //   data: result,
    // });

    sendResponse(res, {
      statusCode: status.OK,
      success: true,
      message: "user login successful",
      data: result,
    });
  } catch (e) {
    next(e);
  }
};

export const authController = {
  loginUser,
};
