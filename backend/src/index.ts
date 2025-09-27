import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import db from "./utils/db";
import userRouter from "./routes/user.routes";
import postRouter from "./routes/post.routes";

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const PORT = process.env.PORT || 8000;

app.get("/health", (req, res) => {
  res.send("Working!!");
});

app.use("/user", userRouter);
app.use("/post", postRouter);

db();
app.listen(PORT, () => {
  console.log(`App is running at port: ${PORT}`);
});
