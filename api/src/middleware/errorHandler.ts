import { NextFunction, Request, Response } from "express";
import { BaseError } from "../shared/errors/BaseError";
import { HttpStatusCode } from "../shared/types/http";
import { errorHandler } from "../shared/errors/ErrorHandler";

const errorMiddleWare = async (
  error: BaseError,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  errorHandler.handleError(error);

  if (process.env.NODE_ENV === "development") devErrors(res, error);
  else if (process.env.NODE_ENV === "production") prodErrors(res, error);
};

const devErrors = (res: Response, error: BaseError) => {
  res.status(error.httpCode).json({
    status: error.httpCode,
    message: error.message,
    stackTrace: error.stack,
    error: error,
  });
};

const prodErrors = (res: Response, error: BaseError) => {
  if (error.isOperational) {
    res.status(error.httpCode).json({
      status: error.httpCode,
      message: error.message,
    });
  } else {
    res.status(500).json({
      status: HttpStatusCode.INTERNAL_SERVER,
      message: "Oops! Something went wrong! Please try again later.",
    });
  }
};

export default errorMiddleWare;
