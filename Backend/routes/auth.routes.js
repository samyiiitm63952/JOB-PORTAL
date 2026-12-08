import express from "express"
import { register, login, logout, sendRegistrationOtp } from '../controllers/auth.controller.js'
import { singleUpload } from "../middleware/multer.js"
import {authRateLimiter} from "../middleware/rateLimiter.js"

const router = express.Router();
router.route("/register").post(authRateLimiter,singleUpload, register);
router.route("/send-otp").post(authRateLimiter,sendRegistrationOtp);
router.route("/login").post(authRateLimiter,login);
router.route("/logout").get(logout);

export default router;

