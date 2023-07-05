import { Router } from "express";
import conversationRouter from "./conversation.route";

const router = Router();

router.get("/", (_, res) => {
  return res.status(200).json({ message: "Yo!" });
});

router.use("/api/conversation", conversationRouter);

export default router;
