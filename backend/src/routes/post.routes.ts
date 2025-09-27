import express from "express";
import {
  createPostController,
  deletePostController,
  getAllPostsController,
  updatePostController,
} from "../controllers/post.controller";
import { isAuthenticated } from "../middleware/auth.middleware";

const postRouter = express.Router();

postRouter.post("/new", isAuthenticated, createPostController);
postRouter.post("/update/:id", isAuthenticated, updatePostController);
postRouter.delete("/delete/:id", deletePostController);
postRouter.get("/", getAllPostsController);

export default postRouter;
