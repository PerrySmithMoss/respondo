import { NextFunction, Request, Response } from "express";
import { generateResponse } from "../services/conversation.service";
import { generateEmailResponseInput } from "../schemas/conversation.schema";
import { APIError } from "../shared/errors/ApiError";
import { BaseError } from "../shared/errors/BaseError";

export async function generateEmailResponseController(
  req: Request<{}, {}, generateEmailResponseInput["body"]>,
  res: Response,
  next: NextFunction
) {
  try {
    const { emailInput } = req.body;

    const data = await generateResponse(emailInput);

    return res.status(200).json(data);
  } catch (err: any) {
    const message =
      err instanceof APIError
        ? err.message
        : `Oops! There was an issue with the server while generating your email response.`;

    res.status((<BaseError>err)?.httpCode || 500).send({
      status: "ERROR",
      message: message,
    });
    next(err);
  }
}
