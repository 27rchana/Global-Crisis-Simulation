import "dotenv/config";
import cors from "cors";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dbSingleton from "./config/dbSingleton.js";
import authRoutes from "./routes/authRoutes.js";
import simulationRoutes from "./routes/simulationRoutes.js";
import leaderboardRoutes from "./routes/leaderboardRoutes.js";
import roleFeatureRoutes from "./routes/roleFeatureRoutes.js";
import insightsRoutes from "./routes/insightsRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.resolve(__dirname, "../client/dist");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);
app.use("/api/simulations", simulationRoutes);
app.use("/api/leaderboard", leaderboardRoutes);
app.use("/api/roles", roleFeatureRoutes);
app.use("/api/insights", insightsRoutes);

app.use(express.static(clientDistPath));
app.get("*", (req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  return res.sendFile(path.join(clientDistPath, "index.html"));
});

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

dbSingleton
  .connect(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  });
