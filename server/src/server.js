import dns from "node:dns";
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import mongoose from "mongoose";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";

const start = async () => {
  try {
    await connectDB();
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    console.log("Server will start without database — only static routes will work");
  }

  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
};

start();
