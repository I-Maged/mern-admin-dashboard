import Content from "../models/Content.js";

export async function getAllContent(query) {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 20));
  const sort = query.sort || "-createdAt";
  const search = query.search || "";
  const status = query.status || "";

  const filter = {};
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { body: { $regex: search, $options: "i" } },
    ];
  }
  if (status) filter.status = status;

  const [data, total] = await Promise.all([
    Content.find(filter)
      .populate("author", "name email")
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit),
    Content.countDocuments(filter),
  ]);

  return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
}

export async function getContentById(id) {
  const content = await Content.findById(id).populate("author", "name email");
  if (!content) throw new Error("Content not found");
  return content;
}

export async function createContent(data, authorId) {
  const content = await Content.create({ ...data, author: authorId });
  return content.populate("author", "name email");
}

export async function updateContent(id, data) {
  const content = await Content.findByIdAndUpdate(id, data, { new: true, runValidators: true }).populate("author", "name email");
  if (!content) throw new Error("Content not found");
  return content;
}

export async function deleteContent(id) {
  const content = await Content.findByIdAndDelete(id);
  if (!content) throw new Error("Content not found");
  return content;
}
