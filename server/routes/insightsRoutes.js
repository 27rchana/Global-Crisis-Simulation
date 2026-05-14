import { Router } from "express";
import { chatAssistant, interpretComparison, interpretSimulation } from "../controllers/insightsController.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/interpret/simulation/:id", requireAuth, interpretSimulation);
router.post("/interpret/comparison", requireAuth, interpretComparison);
router.post("/chat", requireAuth, chatAssistant);

export default router;
