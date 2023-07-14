import { HttpStatusCode } from "../types/http";
import { BaseError } from "./BaseError";

export class ValidationError extends BaseError {
  constructor(
    message: string,
    httpCode = HttpStatusCode.BAD_REQUEST,
    isOperational = true
  ) {
    super(message, httpCode, isOperational);
  }
}
