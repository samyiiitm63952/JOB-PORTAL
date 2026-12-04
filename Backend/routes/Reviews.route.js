import express from "express";
import {postReview,getReviews} from "../controllers/review.controller.js"
import authenticateToken from "../middleware/isAuthenticated.js";
const router = express.Router();
router.route("/postreview").post(authenticateToken,postReview)
router.route("/getAllReviews").get(getReviews);

export default router;