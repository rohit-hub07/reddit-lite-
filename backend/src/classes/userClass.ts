import User from "../models/user.model";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

class UserService {
  username: string;
  password: string;
  email: string;

  constructor(username: string, password: string, email: string) {
    this.username = username;
    this.password = password;
    this.email = email;
  }

  async register() {
    const newUser = await User.create({
      username: this.username,
      password: this.password,
      email: this.email,
    });

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT secret is not defined!");
    }
    const token = jwt.sign(
      { id: newUser._id, email: newUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );
    return { newUser, token };
  }

  static async login(email: string, password: string) {
    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("User not found!");
    }
    const isMatched = await bcrypt.compare(password, user.password);

    if (!isMatched) {
      throw new Error("Email or password is incorrect!");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not defined in environment variables.");
    }
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "24h" }
    );
    return { user, token };
  }
}

export default UserService;
