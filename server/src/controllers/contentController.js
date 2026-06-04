import * as contentService from "../services/contentService.js";

export async function list(req, res, next) {
  try {
    const result = await contentService.getAllContent(req.query);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getById(req, res, next) {
  try {
    const content = await contentService.getContentById(req.params.id);
    res.json(content);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
}

export async function create(req, res, next) {
  try {
    const content = await contentService.createContent(req.body, req.user._id);
    res.status(201).json(content);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function update(req, res, next) {
  try {
    const content = await contentService.updateContent(req.params.id, req.body);
    res.json(content);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

export async function remove(req, res, next) {
  try {
    await contentService.deleteContent(req.params.id);
    res.json({ message: "Content deleted" });
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
}
