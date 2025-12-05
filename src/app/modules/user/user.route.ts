import { Request, Response, Router } from "express";
import { userController } from "./user.controller";

const router = Router();

// user registration
router.post("/", userController.registerUser);

router.get("/", async (req: Request, res: Response) => {
  res.send({
    status: true,
    message: `route is ok⚡`,
  });
});

export const UserRoutes = router;
