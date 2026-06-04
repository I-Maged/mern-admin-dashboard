import { Router } from "express";
import { list, getById, create, update, remove } from "../controllers/userController.js";
import { authenticate } from "../middleware/auth.js";
import { requirePermission } from "../middleware/rbac.js";
import { logAudit } from "../middleware/auditLogger.js";

const router = Router();

router.use(authenticate);
router.use(requirePermission("manage_users"));

router.get("/", list);
router.get("/:id", getById);
router.post("/", logAudit("CREATE", "User"), create);
router.put("/:id", logAudit("UPDATE", "User"), update);
router.delete("/:id", logAudit("DELETE", "User"), remove);

export default router;
