import { NextFunction, Request, Response } from "express";
import { generateResponse } from "../services/conversation.service";
import { generateEmailResponseInput } from "../schemas/conversation.schema";

export async function generateEmailResponseController(
  req: Request<{}, {}, generateEmailResponseInput["body"]>,
  res: Response,
  _next: NextFunction
) {
  const { emailInput } = req.body;

  const data = await generateResponse(emailInput);

  return res.status(200).json(data);
}
