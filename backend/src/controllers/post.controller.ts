import postService from "../classes/postClass";
import { Request, Response } from "express";

export const createPostController = async (req: Request, res: Response) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({
        message: "All fields are required!",
        succcess: false,
      });
    }
    const userId = req?.user?.id;
    const newPost = await postService.createPost(title, content, userId);
    console.log("New post: ", newPost);
    if (!newPost) {
      return res.status(500).json({
        message: "Something went wrong",
        success: false,
      });
    }
    res.status(201).json({
      message: "Post created successfully!",
      success: true,
      newPost: newPost,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error creating the post!",
      success: false,
    });
  }
};

export const updatePostController = async (req: Request, res: Response) => {
  try {
    const { title, content } = req.body;
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        message: "Post doesn't exist!",
        success: false,
      });
    }
    if (!title || !content) {
      return res.status(400).json({
        message: "All fields are required!",
        success: false,
      });
    }
    const post = await postService.updatePost(id, title, content);
    res.status(200).json({
      message: "Post updated successfully!",
      success: true,
      updatedPost: post,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error updating the post!",
      success: false,
    });
  }
};

export const deletePostController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        message: "Post doesn't exist!",
        success: false,
      });
    }
    await postService.deletePost(id);
    res.status(200).json({
      message: "Post deleted successfully!",
      success: true,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error deleting post!",
      success: false,
    });
  }
};

export const getAllPostsController = async (req: Request, res: Response) => {
  try {
    const allPosts = await postService.getAllPost();
    res.status(200).json({
      message: "Posts fetched successfully!",
      success: true,
      allPosts: allPosts,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetcing the posts!",
      success: false,
    });
  }
};

export const getPostController = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        message: "Post doesn't exist!",
        success: false,
      });
    }
    const post = await postService.getPostById(id);
    console.log("Post: ", post);
    if (!post) {
      return res.status(404).json({
        message: "Post doesn't exist!",
        success: false,
      });
    }
    res.status(200).json({
      message: "Post fetched successfully",
      success: true,
      post: post,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error: "+error.message,
      success: false,
    });
  }
};
