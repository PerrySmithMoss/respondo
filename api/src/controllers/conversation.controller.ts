import { Request, Response } from "express";
import { generateResponse } from "../services/conversation.service";
import { generateEmailResponseInput } from "../schemas/conversation.schema";

export async function generateEmailResponseController(
  req: Request<{}, {}, generateEmailResponseInput["body"]>,
  res: Response
) {
  try {
    const { emailInput } = req.body;

    const data = await generateResponse(emailInput);

    return res.status(200).json(data);
  } catch (e: any) {
    console.error(e);
    return res.status(409).send(e.message);
  }
}
