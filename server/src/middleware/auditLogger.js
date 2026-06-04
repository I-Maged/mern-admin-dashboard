import AuditLog from "../models/AuditLog.js";

export function logAudit(action, resource) {
  return async (req, res, next) => {
    const originalJson = res.json.bind(res);

    res.json = function (body) {
      if (res.statusCode < 400) {
        AuditLog.create({
          user: req.user?._id || null,
          action,
          resource,
          resourceId: req.params.id || body?._id || null,
          details: `${req.method} ${req.originalUrl}`,
          ip: req.ip,
        }).catch(() => {});
      }
      return originalJson(body);
    };

    next();
  };
}
