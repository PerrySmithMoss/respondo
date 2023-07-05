import { logger } from "../../utils/logger";
import bunyan from "bunyan";
import { BaseError } from "./BaseError";

export class ErrorHandler {
  logger: bunyan;

  constructor(logger: bunyan) {
    this.logger = logger;
  }

  public async handleError(err: Error) {
    logger.error(err);
  }

  public isTrustedError(error: Error) {
    return error instanceof BaseError && error.isOperational;
  }
}

export const errorHandler = new ErrorHandler(logger);
