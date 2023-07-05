import { Router } from "express";
import { generateEmailResponseController } from "../controllers/conversation.controller";
import validateResource from "../middleware/validateResource";
import { generateEmailResponseSchema } from "../schemas/conversation.schema";

const conversationRouter = Router();

conversationRouter.post(
  "/generateEmailResponse",
  validateResource(generateEmailResponseSchema),
  generateEmailResponseController
);

export default conversationRouter;
