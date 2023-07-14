import { Router } from "express";
import { generateEmailResponseController } from "../controllers/conversation.controller";
import validateResource from "../middleware/validateResource";
import { generateEmailResponseSchema } from "../schemas/conversation.schema";
import tryCatch from "../utils/tryCatch";

const conversationRouter = Router();

conversationRouter.post(
  "/generateEmailResponse",
  validateResource(generateEmailResponseSchema),
  tryCatch(generateEmailResponseController)
);

export default conversationRouter;
