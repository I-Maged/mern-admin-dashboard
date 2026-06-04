import * as analyticsService from "../services/analyticsService.js";

export async function overview(req, res, next) {
  try {
    const data = await analyticsService.getOverview();
    res.json(data);
  } catch (err) {
    next(err);
  }
}
