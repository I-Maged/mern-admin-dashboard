import User from "../models/User.js";
import Content from "../models/Content.js";
import AuditLog from "../models/AuditLog.js";

export async function getOverview() {
  const [totalUsers, totalContent, publishedContent, recentLogins] = await Promise.all([
    User.countDocuments(),
    Content.countDocuments(),
    Content.countDocuments({ status: "published" }),
    AuditLog.countDocuments({ action: "LOGIN", createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) } }),
  ]);

  const activeUsers = await User.countDocuments({ isActive: true });

  return { totalUsers, activeUsers, totalContent, publishedContent, recentLogins };
}
