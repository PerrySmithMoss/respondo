import { NextFunction, Request, Response } from "express";
import { BaseError } from "../shared/classes/BaseError";
import { errorHandler } from "../shared/classes/ErrorHandler";

const errorMiddleWare = async (
  error: BaseError,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!errorHandler.isTrustedError(error)) {
    next(error);
    return;
  }
  await errorHandler.handleError(error);
};

export default errorMiddleWare;
