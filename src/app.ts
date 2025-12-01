import express, { Application, NextFunction, Request, Response } from "express";
import cors from "cors";
import router from "./app/routes";
const app: Application = express();

//parsers
app.use(express.json());
app.use(cors());

// application routes
app.use("/api/v1", router);

app.get("/", async (req: Request, res: Response) => {
  res.send({
    status: true,
    message: `e-commerce platform nextMart is on⚡`,
  });
});

// // global error handler
// app.use((e: any, req: Request, res: Response, next: NextFunction) => {
//   if (e) {
//     res.status(400).json({
//       success: false,
//       message: "failed with global e handler",
//     });
//   }
// });

export default app;
