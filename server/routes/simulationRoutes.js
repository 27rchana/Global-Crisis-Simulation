import { Router } from "express";
import {
  compareSimulations,
  exportSimulationReport,
  getAllSimulations,
  getMySimulations,
  runSimulation
} from "../controllers/simulationController.js";
import { requireAuth } from "../middleware/auth.js";
import { requireRole } from "../middleware/role.js";

const router = Router();

router.post("/run", requireAuth, runSimulation);
router.get("/mine", requireAuth, getMySimulations);
router.post("/compare", requireAuth, compareSimulations);
router.get("/:id/export", requireAuth, exportSimulationReport);
router.get("/admin/all", requireAuth, requireRole("admin", "professor", "researcher"), getAllSimulations);

export default router;
