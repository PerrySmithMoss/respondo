import express from "express";
import router from "../routes";
import cors from "cors";
import errorMiddleware from "../middleware/errorHandler";
import { errorHandler } from "../shared/classes/ErrorHandler";

function createServer() {
  const app = express();

  app.use(express.json());

  app.use(cors());

  app.use(router);

  app.use(errorMiddleware);

  process.on("uncaughtException", async (error: Error) => {
    await errorHandler.handleError(error);
    if (!errorHandler.isTrustedError(error)) process.exit(1);
  });

  process.on("unhandledRejection", (reason: Error) => {
    throw reason;
  });

  return app;
}

export default createServer;
