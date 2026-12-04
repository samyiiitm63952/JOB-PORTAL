import express from "express";
import { chatWithBot } from "../controllers/chat.controller.js";

const router = express.Router();
router.route("/").post(chatWithBot);

export default router;