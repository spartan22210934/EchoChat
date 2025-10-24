import jwt from "jsonwebtoken";
import { ENV } from "./env.js";
export const generateToken = (userId, res) => {
  const { JWT_SECRET } = ENV;

  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }

  const token = jwt.sign({ userId }, JWT_SECRET, {
    expiresIn: "7d",
  });

  res.cookie("jwt", token, {
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    httpOnly: true,                  // prevent XSS
    sameSite: "strict",              // prevent CSRF
    secure: process.env.NODE_ENV === "development", // only HTTPS in production
  });

  return token;
};
