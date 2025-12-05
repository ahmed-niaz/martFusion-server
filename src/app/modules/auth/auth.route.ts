import { NextFunction, Request, Response, Router } from "express";
import z from "zod";
import validateRequest from "../../middlewares/validate.request";
import { authValidation } from "./auth.validation";
import { authController } from "./auth.controller";

const router = Router();

// todo: basic step
// router.post(
//   "/login",
//   validateRequest(authValidation.loginValidationSchema),
//   (req: Request, res: Response) => {
//     const userData = req.body;

//     console.log(userData);
//     res.json({
//       success: true,
//       message: "Login successful",
//       data: userData,
//     });
//   }
// );

router.post(
  "/login",
  validateRequest(authValidation.loginValidationSchema),
  authController.loginUser
);

export const AuthRoutes = router;
