import { Router } from "express";
import { getRoleFeatures } from "../controllers/roleFeaturesController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/features", requireAuth, getRoleFeatures);

export default router;
