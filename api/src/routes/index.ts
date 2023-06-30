import { Router } from "express";
import { generateEmailResponseController } from "../controllers/conversation.controller";
import validateResource from "../middleware/validateResource";
import { generateEmailResponseSchema } from "../schema/conversation.schema";

const router = Router();

router.get("/", (_, res) => {
  return res.status(200).json({ message: "Yo!" });
});

router.post(
  "/api/conversation/generateEmailResponse",
  validateResource(generateEmailResponseSchema),
  generateEmailResponseController
);

export default router;
