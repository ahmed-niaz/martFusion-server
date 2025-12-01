import { Request, Response, Router } from "express";

const router = Router();

router.get("/", async (req: Request, res: Response) => {
  res.send({
    status: true,
    message: `route is ok⚡`,
  });
});

export const UserRoutes = router;
