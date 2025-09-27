import express from "express";
import {
  createPostController,
  deletePostController,
  getAllPostsController,
  getPostController,
  updatePostController,
} from "../controllers/post.controller";
import { isAuthenticated, isPostOwner } from "../middleware/auth.middleware";

const postRouter = express.Router();

postRouter.post("/new", isAuthenticated, createPostController);
postRouter.post("/update/:id", isAuthenticated,isPostOwner, updatePostController);
postRouter.delete("/delete/:id",isAuthenticated, isPostOwner, deletePostController);
postRouter.get("/", getAllPostsController);
postRouter.get("/:id", getPostController);

export default postRouter;
