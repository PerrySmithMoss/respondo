import { HttpStatusCode } from "./../shared/types/http";
import express from "express";
import router from "../routes";
import cors from "cors";
import errorMiddleware from "../middleware/errorHandler";
import { errorHandler } from "../shared/errors/ErrorHandler";
import { APIError } from "../shared/errors/ApiError";
import { BaseError } from "../shared/errors/BaseError";

function createServer() {
  const app = express();

  app.use(express.json());

  app.use(cors());

  app.use(router);

  app.all("*", (req, res, next) => {
    const err = new APIError(
      `Can't find ${req.originalUrl} on the server!`,
      req.url,
      HttpStatusCode.NOT_FOUND,
      true
    );

    res.status(err.httpCode).json({
      status: "ERROR",
      message: err.message,
    });

    next(err);
  });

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
