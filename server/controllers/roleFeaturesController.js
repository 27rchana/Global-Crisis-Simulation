import Simulation from "../models/Simulation.js";
import User from "../models/User.js";
import dbSingleton from "../config/dbSingleton.js";
import { memoryStore } from "../services/memoryStore.js";

const avg = (items) => {
  if (!items.length) return 0;
  return items.reduce((acc, value) => acc + value, 0) / items.length;
};

const scoreBandLabel = (score) => {
  if (score >= 800) return "Advanced";
  if (score >= 500) return "Intermediate";
  return "Foundational";
};

const crisisCounts = (simulations) =>
  simulations.reduce((acc, sim) => {
    acc[sim.crisisType] = (acc[sim.crisisType] || 0) + 1;
    return acc;
  }, {});

export const getRoleFeatures = async (req, res) => {
  const { role, id } = req.user;
  const usingMemory = dbSingleton.isMemoryMode();

  const mySims = usingMemory
    ? memoryStore.findSimulationsByUserId(id)
    : await Simulation.find({ userId: id }).sort({ createdAt: -1 }).limit(100);
  const allSims = usingMemory ? memoryStore.findAllSimulations() : await Simulation.find().sort({ createdAt: -1 }).limit(500);

  const common = {
    totalRuns: mySims.length,
    averageScore: Number(avg(mySims.map((sim) => Number(sim.score || 0))).toFixed(2)),
    strongestBand: scoreBandLabel(avg(mySims.map((sim) => Number(sim.score || 0))))
  };

  if (role === "student") {
    const grouped = crisisCounts(mySims);
    const recommended = ["pandemic", "climate", "economic", "conflict"].sort(
      (a, b) => (grouped[a] || 0) - (grouped[b] || 0)
    );

    return res.json({
      role,
      title: "Student Learning Toolkit",
      actions: ["Try guided practice scenarios", "Track your progress band", "Focus low-practice crisis types"],
      details: {
        recommendedPracticeOrder: recommended,
        practiceTarget: Math.max(5, 12 - mySims.length),
        recentRuns: mySims.slice(0, 3).map((sim) => ({ crisisType: sim.crisisType, score: Number(sim.score || 0) }))
      },
      common
    });
  }

  if (role === "professor") {
    const byType = Object.entries(crisisCounts(allSims)).map(([crisisType, count]) => ({
      crisisType,
      count
    }));

    return res.json({
      role,
      title: "Professor Cohort Overview",
      actions: ["Review class-wide crisis coverage", "Monitor score distribution", "Use top cases as teaching examples"],
      details: {
        cohortRuns: allSims.length,
        cohortAverageScore: Number(avg(allSims.map((sim) => Number(sim.score || 0))).toFixed(2)),
        simulationsByType: byType,
        topScenarios: allSims.slice(0, 5).map((sim) => ({
          crisisType: sim.crisisType,
          country: sim.country,
          score: Number(sim.score || 0)
        }))
      },
      common
    });
  }

  if (role === "researcher") {
    const sample = allSims.slice(0, 50).map((sim) => ({
      crisisType: sim.crisisType,
      country: sim.country,
      duration: sim.duration,
      score: Number(sim.score || 0),
      createdAt: sim.createdAt
    }));

    return res.json({
      role,
      title: "Research Analytics Workspace",
      actions: ["Use anonymized simulation sample", "Compare policy outcomes by crisis", "Review temporal run trends"],
      details: {
        datasetSize: sample.length,
        scoreVarianceHint:
          sample.length > 1 ? Number((Math.max(...sample.map((s) => s.score)) - Math.min(...sample.map((s) => s.score))).toFixed(2)) : 0,
        anonymizedSample: sample
      },
      common
    });
  }

  const users = usingMemory ? memoryStore.findAllUsers() : await User.find().select("role");
  const roleDistribution = users.reduce((acc, user) => {
    acc[user.role] = (acc[user.role] || 0) + 1;
    return acc;
  }, {});

  return res.json({
    role,
    title: "Admin Operations Console",
    actions: ["Track platform usage health", "Review role adoption", "Audit high-performing scenarios"],
    details: {
      totalUsers: usingMemory ? memoryStore.countUsers() : await User.countDocuments(),
      totalSimulations: usingMemory ? memoryStore.countSimulations() : await Simulation.countDocuments(),
      roleDistribution,
      recentHighScores: allSims
        .slice()
        .sort((a, b) => Number(b.score || 0) - Number(a.score || 0))
        .slice(0, 5)
        .map((sim) => ({ crisisType: sim.crisisType, country: sim.country, score: Number(sim.score || 0) }))
    },
    common
  });
};
