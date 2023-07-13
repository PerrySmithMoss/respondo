import { BaseError } from "./BaseError";

export class ValidationError extends BaseError {
  errorCode = 400;
  errorType = "VALIDATION_ERROR";

  constructor(message: string) {
    super(message);

    Object.setPrototypeOf(this, ValidationError.prototype);
  }
}
