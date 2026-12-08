import express from "express";
import { chatWithBot } from "../controllers/chat.controller.js";
import { aiRateLimiter } from "../middleware/rateLimiter.js";

const router = express.Router();
router.route("/").post(aiRateLimiter,chatWithBot);

export default router;