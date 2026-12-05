import express from "express";
import {createpost,deletePost,getAllPosts,togglelikepost} from "../controllers/community.controller.js"
import isAuthenticated from "../middleware/isAuthenticated.js"

const router = express.Router();
router.route("/createPost").post(isAuthenticated,createpost);
router.route("/deletepost/:id").delete(isAuthenticated,deletePost);
router.route("/getAllposts").get(getAllPosts);
router.route("/togglelike/:id").put(isAuthenticated,togglelikepost);


export default router;