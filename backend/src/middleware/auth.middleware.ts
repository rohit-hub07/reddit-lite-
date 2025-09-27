import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { NextFunction, Request, Response } from "express";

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
