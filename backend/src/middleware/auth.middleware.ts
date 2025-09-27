import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { NextFunction, Request, Response } from "express";
import User from "../models/user.model";
import Post from "../models/post.model";

declare global {
  namespace Express {
    interface Request {
      user?: any;
    }
  }
}

dotenv.config();

export const isAuthenticated = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies?.token;
    console.log("token: ", token);
    if (!token) {
      return res.status(404).json({
        message: "Please login!",
        success: false,
      });
    }
    if (!process.env.JWT_SECRET) {
      return res.status(500).json({
        message: "JWT secret is not defined!",
        success: false,
      });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("decoded value: ", decoded);
    req.user = decoded;
    next();
  } catch (error: any) {
    console.log("Error inside of auth middleware: ", error.message);
    return res.status(500).json({
      message: "Something went wrong!",
      success: false,
    });
  }
};

export const isPostOwner = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    if (!id) {
      return res.status(404).json({
        message: "Post doesn't exist!",
        success: false,
      });
    }
    const userId = req.user?.id;
    if (!userId) {
      return res.status(404).json({
        message: "Please login!",
      });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        message: "User doesn't exist with the provided email!",
        success: false,
      });
    }
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({
        message: "Post doesn't exist!",
        success: false,
      });
    }

    if (post.userId?.toString() !== user._id.toString()) {
      return res.status(403).json({
        message: "You can't delete or update other posts!",
        success: false,
      });
    }
    next();
  } catch (error: any) {
    console.log("Error while checking the authorization: ", error.message);
    res.status(500).json({
      message: "Something went wrong!",
      success: false,
    });
  }
};
