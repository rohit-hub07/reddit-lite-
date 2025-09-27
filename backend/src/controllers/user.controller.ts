import UserService from "../classes/userClass";
import User from "../models/user.model";
import { Request, Response } from "express";
import validator from "validator";

export const registerUser = async (req: Request, res: Response) => {
  try {
    const { username, email, password } = req.body;
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        message: "Invalid email format!",
        success: false,
      });
    }
    if (!username || !email || !password) {
      return res.status(400).json({
        message: "All fileds are required!",
        success: false,
      });
    }
    const existingUser = await User.find({ email });
    console.log("User: ", existingUser);
    if (existingUser && existingUser.length > 0) {
      return res.status(409).json({
        message: "User already exists!",
        success: false,
      });
    }
    const userService = new UserService(username, password, email);
    const { newUser, token } = await userService.register();
    // console.log("newUSer and token: ", newUser, token);
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production"
          ? ("none" as "none")
          : ("lax" as "lax"),
      maxAge: 24 * 60 * 60 * 1000,
    };
    res.cookie("token", token, cookieOptions);
    res.status(201).json({
      message: "User registered successfully!",
      success: true,
      newUser: newUser,
    });
  } catch (error: any) {
    console.log("Error: ", error.message);
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

export const loginController = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        message: "All fields are required!",
        success: false,
      });
    }
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        message: "invalid email!",
        success: false,
      });
    }
    const { user, token } = await UserService.login(email, password);
    const cookieOptions = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production"
          ? ("none" as "none")
          : ("lax" as "lax"),
      maxAge: 24 * 60 * 60 * 1000,
    };
    res.cookie("token", token, cookieOptions);
    res.status(200).json({
      message: "User loggedIn successfully!",
      success: true,
      user: user,
    });
  } catch (error: any) {
    res.status(500).json({
      message: "Error while logging",
      success: false,
    });
  }
};
export const logoutController = async (req: Request, res: Response) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite:
        process.env.NODE_ENV === "production"
          ? ("none" as "none")
          : ("lax" as "lax"),
    });
    res.status(200).json({
      message: "User logged out successfully!",
      success: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Something went wrong!",
      success: false,
    });
  }
};

export const profileController = async (req: Request, res: Response) => {
  try {
    const token = req?.user;
    console.log("token: ", token);
    if (!token) {
      return res.status(404).json({
        message: "Please login!",
        success: false,
      });
    }
    const user = await User.findById({ _id: token.id });
    if (!user) {
      return res.status(404).json({
        message: "User doesn't exist with the provided email!",
        success: false,
      });
    }
    res.status(200).json({
      message: "User profile fetced successfully!",
      success: true,
      user: user,
    });
  } catch (error: any) {
    console.log("Error getting user profile", error.message);
    res.status(500).json({
      message: "Error fetching the user profile",
      success: false,
    });
  }
};
