import express from "express";
import {
  sendMessage,
  getConversationHistory,
} from "../controllers/chatController.js";

const router = express.Router();

router.post("/send", sendMessage);
router.get("/history", getConversationHistory);

export default router;
