import { HttpStatusCode } from "../types/http";
import { BaseError } from "./BaseError";

export class APIError extends BaseError {
  constructor(
    message: string,
    httpCode = HttpStatusCode.INTERNAL_SERVER,
    isOperational = true
  ) {
    super(message, httpCode, isOperational);
  }
}
