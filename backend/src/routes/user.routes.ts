import express from "express";
import { loginController, logoutController, profileController, registerUser } from "../controllers/user.controller";
import { isAuthenticated } from "../middleware/auth.middleware";


const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/login", loginController);
userRouter.get("/logout",isAuthenticated, logoutController);
userRouter.get("/profile",isAuthenticated, profileController);

export default userRouter