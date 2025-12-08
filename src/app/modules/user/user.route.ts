import { Request, Response, Router } from "express";
import { userController } from "./user.controller";
import validateRequest from "../../middlewares/validate.request";
import { userValidation } from "./user.validation";

const router = Router();

// user registration
router.post(
  "/",
  validateRequest(userValidation.userValidationSchema),
  userController.registerUser
);

router.get("/", async (req: Request, res: Response) => {
  res.send({
    status: true,
    message: `route is ok⚡`,
  });
});

export const UserRoutes = router;
