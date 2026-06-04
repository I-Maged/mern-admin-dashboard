export function paginate(model, populateFields = "") {
  return async (req, res, next) => {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit) || 20));
    const sort = req.query.sort || "-createdAt";
    const search = req.query.search || "";
    const filter = { ...req.query };

    delete filter.page;
    delete filter.limit;
    delete filter.sort;
    delete filter.search;

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    try {
      const [data, total] = await Promise.all([
        model
          .find(filter)
          .populate(populateFields)
          .sort(sort)
          .skip((page - 1) * limit)
          .limit(limit),
        model.countDocuments(filter),
      ]);

      res.json({
        data,
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      });
    } catch (err) {
      next(err);
    }
  };
}
