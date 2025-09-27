import { Request, Response } from "express";
import replyService from "../classes/replyClass";

export const createReplyController = async (req: Request, res: Response) => {
  try {
    const { content } = req.body;
    const { postId } = req.params;
    if (!postId) {
      return res.status(404).json({
        message: "Post doesn't exist!",
        success: false,
      });
    }
    if (!content) {
      return res.status(404).json({
        message: "All fields are required!",
        success: false,
      });
    }
    const userId = req.user?.id;
    if (!userId) {
      return res.status(404).json({
        message: "Please login!",
        success: false,
      });
    }
    const reply = await replyService.createReply(content, userId, postId);
    if (!reply) {
      return res.status(404).json({
        message: "Something went wrong!",
        success: false,
      });
    }
    res.status(201).json({
      message: "Reply added!",
      success: true,
      reply: reply,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error: " + error.message,
      success: false,
    });
  }
};
