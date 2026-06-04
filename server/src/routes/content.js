import { Router } from "express";
import { list, getById, create, update, remove } from "../controllers/contentController.js";
import { authenticate } from "../middleware/auth.js";
import { requirePermission } from "../middleware/rbac.js";
import { logAudit } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);
router.use(requirePermission("manage_content"));

router.get("/", list);
router.get("/:id", getById);
router.post("/", logAudit("CREATE", "Content"), create);
router.put("/:id", logAudit("UPDATE", "Content"), update);
router.delete("/:id", logAudit("DELETE", "Content"), remove);

export default router;
