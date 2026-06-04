import { registerUser, loginUser } from "../services/authService.js";
import AuditLog from "../models/AuditLog.js";

export async function register(req, res, next) {
  try {
    const result = await registerUser(req.body);
    await AuditLog.create({
      user: result.user._id,
      action: "CREATE",
      resource: "User",
      resourceId: result.user._id,
      details: "User registered",
      ip: req.ip,
    });
    res.status(201).json(result);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function login(req, res, next) {
  try {
    const result = await loginUser(req.body);
    await AuditLog.create({
      user: result.user._id,
      action: "LOGIN",
      resource: "User",
      resourceId: result.user._id,
      details: "User logged in",
      ip: req.ip,
    });
    res.json(result);
  } catch (err) {
    res.status(401).json({ message: err.message });
  }
}

export async function getMe(req, res) {
  res.json(req.user);
}
