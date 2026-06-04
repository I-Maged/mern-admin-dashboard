import User from "../models/User.js";
import Role from "../models/Role.js";

export async function getAllUsers(query) {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 20));
  const sort = query.sort || "-createdAt";
  const search = query.search || "";
  const roleFilter = query.role || "";

  const filter = {};
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }
  if (roleFilter) {
    const role = await Role.findOne({ name: roleFilter });
    if (role) filter.role = role._id;
  }

  const [data, total] = await Promise.all([
    User.find(filter)
      .populate("role")
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit),
    User.countDocuments(filter),
  ]);

  return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
}

export async function getUserById(id) {
  const user = await User.findById(id).populate("role");
  if (!user) throw new Error("User not found");
  return user;
}

export async function createUser({ name, email, password, role: roleId }) {
  const existing = await User.findOne({ email });
  if (existing) throw new Error("Email already in use");

  const role = roleId ? await Role.findById(roleId) : await Role.findOne({ name: "Editor" });
  if (!role) throw new Error("Role not found");

  const user = await User.create({ name, email, password, role: role._id });
  return user.populate("role");
}

export async function updateUser(id, updates) {
  if (updates.password) {
    const user = await User.findById(id);
    if (!user) throw new Error("User not found");
    user.password = updates.password;
    Object.assign(user, updates);
    return user.save().then((u) => u.populate("role"));
  }

  const user = await User.findByIdAndUpdate(id, updates, { new: true, runValidators: true }).populate("role");
  if (!user) throw new Error("User not found");
  return user;
}

export async function deleteUser(id) {
  const user = await User.findByIdAndDelete(id);
  if (!user) throw new Error("User not found");
  return user;
}
