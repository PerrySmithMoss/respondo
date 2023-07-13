import { NextFunction, Request, Response } from "express";
import { BaseError } from "../shared/errors/BaseError";
import { errorHandler } from "../shared/errors/ErrorHandler";

const errorMiddleWare = async (
  error: BaseError,
  _req: Request,
  _res: Response,
  next: NextFunction
) => {
  if (!errorHandler.isTrustedError(error)) {
    next(error);
    return;
  }
  await errorHandler.handleError(error);
};

export default errorMiddleWare;
