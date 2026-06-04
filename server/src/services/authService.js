import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Role from "../models/Role.js";
import { env } from "../config/env.js";

function generateToken(userId) {
  return jwt.sign({ userId }, env.jwtSecret, { expiresIn: env.jwtExpiresIn });
}

export async function registerUser({ name, email, password }) {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new Error("Email already in use");
  }

  let defaultRole = await Role.findOne({ name: "Editor" });
  if (!defaultRole) {
    defaultRole = await Role.create({
      name: "Editor",
      description: "Default editor role",
      permissions: ["manage_content"],
    });
  }

  const user = await User.create({ name, email, password, role: defaultRole._id });
  await user.populate("role");

  return { user, token: generateToken(user._id) };
}

export async function loginUser({ email, password }) {
  const user = await User.findOne({ email }).populate("role");
  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  if (!user.isActive) {
    throw new Error("Account is deactivated");
  }

  return { user, token: generateToken(user._id) };
}
