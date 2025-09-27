import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const db = async () => {
  await mongoose
    .connect(process.env.DB_URL as string)
    .then(() => console.log("Connected to DB!"))
    .catch((err) => console.log("Error connecting to db: ", err.message));
};

export default db;