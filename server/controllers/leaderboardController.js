import Simulation from "../models/Simulation.js";
import dbSingleton from "../config/dbSingleton.js";
import { memoryStore } from "../services/memoryStore.js";

export const getLeaderboard = async (_req, res) => {
  if (dbSingleton.isMemoryMode()) {
    const leaders = memoryStore.getLeaderboard(10).map((item) => ({
      _id: item._id,
      userId: item.userId,
      crisisType: item.crisisType,
      country: item.country,
      score: item.score,
      createdAt: item.createdAt
    }));
    return res.json(leaders);
  }

  const leaders = await Simulation.aggregate([
    { $sort: { score: -1 } },
    { $limit: 10 },
    {
      $project: {
        _id: 1,
        userId: 1,
        crisisType: 1,
        country: 1,
        score: 1,
        createdAt: 1
      }
    }
  ]);
  return res.json(leaders);
};
