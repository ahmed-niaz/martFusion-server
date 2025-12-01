import { Server } from "http";
import app from "./app";
import config from "./app/config";
import mongoose from "mongoose";

let server: Server | null = null;

async function bootstrap() {
  try {
    await mongoose.connect(config.database_url as string);
    server = app.listen(config.port, () => {
      console.log(`nextMart listening on port ${config.port}`);
    });
  } catch (e) {
    console.error("Failed to connect to database:", e);
  }
}

bootstrap();
