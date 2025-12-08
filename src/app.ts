import express, { Application, Request, Response } from "express";
import cors from "cors";
import router from "./app/routes";
import { globalErrorHandler } from "./app/middlewares/global.error.handler";
import { notFound } from "./app/middlewares/not.found";
const app: Application = express();

//parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// application routes
app.use("/api/v1", router);

app.get("/", async (req: Request, res: Response) => {
  res.send({
    status: true,
    message: `e-commerce platform nextMart is on⚡`,
  });
});

// todo: global error handler
app.use(globalErrorHandler);

// todo: not Found
app.use(notFound);

export default app;
