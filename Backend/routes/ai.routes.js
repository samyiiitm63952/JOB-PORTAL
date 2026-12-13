import express from "express"
import {parseResume}  from "../controllers/ai.controller.js"
import {aiRateLimiter} from "../middleware/rateLimiter.js"
import {singleUpload} from "../middleware/multer.js"
import authenticateToken from "../middleware/isAuthenticated.js";

const router = express.Router();

router.route("/parse-resume").post(authenticateToken,aiRateLimiter,singleUpload,parseResume);

export default router;