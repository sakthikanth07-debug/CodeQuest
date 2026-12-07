
import express from "express";
import { aiChat } from "../controller/aiController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import aiRateLimiter from "../middleware/aiRateLimiter.js";

const router = express.Router();

// Protected AI chatbot route
router.post("/chat", authMiddleware, aiRateLimiter, aiChat);

export default router;
