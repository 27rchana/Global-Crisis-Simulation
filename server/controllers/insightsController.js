import Simulation from "../models/Simulation.js";
import dbSingleton from "../config/dbSingleton.js";
import { memoryStore } from "../services/memoryStore.js";

const getUserSimulations = async (userId) => {
  if (dbSingleton.isMemoryMode()) {
    return memoryStore.findSimulationsByUserId(userId);
  }
  return Simulation.find({ userId }).sort({ createdAt: -1 });
};

const getSimulationById = async (id, userId) => {
  if (dbSingleton.isMemoryMode()) {
    return memoryStore.findSimulationByIdForUser(id, userId);
  }
  return Simulation.findOne({ _id: id, userId });
};

const getSimulationsByIds = async (ids, userId) => {
  if (dbSingleton.isMemoryMode()) {
    return memoryStore.findManyByIdsForUser(ids, userId);
  }
  return Simulation.find({ _id: { $in: ids }, userId });
};

const trendLabel = (first, last) => {
  if (last > first * 1.05) return "increased significantly";
  if (last < first * 0.95) return "decreased significantly";
  return "remained relatively stable";
};

const scoreMeaning = (score, metricCount = 0) => {
  const value = Number(score || 0);
  const averagePerMetric = metricCount > 0 ? value / metricCount : value;
  const tier = value >= 1100 ? "excellent" : value >= 850 ? "strong" : value >= 600 ? "moderate" : "developing";

  return {
    value,
    averagePerMetric,
    tier,
    explanation: `Score is a composite index in points, not a percentage. A score of ${value.toFixed(
      2
    )} means combined weighted outcome strength across the model metrics; average contribution is ${averagePerMetric.toFixed(
      2
    )} points per metric, which is considered ${tier} for this simulator.`
  };
};

const normalizeText = (text) => String(text || "").trim().toLowerCase();

const extractScoreFromText = (text) => {
  const match = normalizeText(text).match(/(?:score\s*[:=]?\s*|^)(\d{2,5}(?:\.\d+)?)/);
  return match ? Number(match[1]) : null;
};

const generalAssistantReply = (message) => {
  const prompt = normalizeText(message);
  const askedScore = extractScoreFromText(prompt);

  if (!prompt) {
    return "I can answer general questions and simulation questions. Ask me anything, or request an interpretation of your latest run.";
  }

  if (prompt.includes("hello") || prompt.includes("hi") || prompt.includes("hey")) {
    return "Hello. I can explain simulation outcomes, policy effects, and score meaning in detail.";
  }

  if (prompt.includes("who are you") || prompt.includes("what can you do")) {
    return "I am your crisis simulation assistant. I can interpret simulation results, compare scenarios, explain score meaning, and answer general project questions.";
  }

  if (prompt.includes("unit") || prompt.includes("percentage") || prompt.includes("what does score") || prompt.includes("score mean") || askedScore !== null) {
    const score = askedScore ?? 936;
    const meaning = scoreMeaning(score, 4);
    return `${meaning.explanation} For example, score ${score.toFixed(
      0
    )} is not ${score.toFixed(0)}%; it is a points-based composite index.`;
  }

  if (prompt.includes("policy") || prompt.includes("slider") || prompt.includes("how to improve")) {
    return "A practical approach is to adjust one policy at a time, rerun for the same duration, and compare score change plus metric trend changes to identify sensitivity.";
  }

  if (prompt.includes("random") || prompt.includes("joke")) {
    return "Random crisis-analyst joke: In simulations, everyone wants stability, but no one agrees on the policy slider position.";
  }

  return "I can answer general questions, and I specialize in simulation insights. If you share a specific question, I will give a direct explanation with actionable interpretation.";
};

const buildSimulationInterpretation = (sim) => {
  const history = sim.results?.history || [];
  const finalMetrics = sim.results?.finalMetrics || {};
  const metricEntries = Object.entries(finalMetrics).filter(([, value]) => typeof value === "number");

  if (!history.length || !metricEntries.length) {
    return "Not enough simulation data is available yet. Run the scenario again with a longer duration for deeper interpretation.";
  }

  const firstMetrics = history[0].metrics || {};
  const topMetric = metricEntries.reduce((best, current) => (current[1] > best[1] ? current : best), metricEntries[0]);
  const lowMetric = metricEntries.reduce((worst, current) => (current[1] < worst[1] ? current : worst), metricEntries[0]);

  const trendNotes = metricEntries.slice(0, 4).map(([key, value]) => {
    const start = Number(firstMetrics[key] ?? value);
    const end = Number(value);
    return `${key} ${trendLabel(start, end)} from ${start.toFixed(2)} to ${end.toFixed(2)}`;
  });

  const eventCount = history.filter((row) => row.event).length;
  const scoreInfo = scoreMeaning(sim.score, metricEntries.length);

  return [
    `Scenario summary: This ${sim.crisisType} simulation for ${sim.country} over ${sim.duration} years ended with an overall score of ${Number(sim.score || 0).toFixed(2)}.`,
    `Score unit: ${scoreInfo.explanation}`,
    `Performance signal: The strongest final indicator is ${topMetric[0]} (${Number(topMetric[1]).toFixed(2)}), while the most fragile indicator is ${lowMetric[0]} (${Number(lowMetric[1]).toFixed(2)}).`,
    `Trend analysis: ${trendNotes.join("; ")}.`,
    `Risk/events analysis: ${eventCount} random event(s) occurred during the run, indicating ${
      eventCount > 2 ? "high scenario volatility" : "manageable scenario volatility"
    }.`
  ].join("\n\n");
};

const buildComparisonInterpretation = (simulations) => {
  if (!simulations.length) {
    return "No simulations were selected for comparison.";
  }

  const ranked = [...simulations].sort((a, b) => Number(b.score || 0) - Number(a.score || 0));
  const highest = ranked[0];
  const lowest = ranked[ranked.length - 1];
  const avgScore = ranked.reduce((acc, sim) => acc + Number(sim.score || 0), 0) / ranked.length;

  const spread = Number(highest.score || 0) - Number(lowest.score || 0);
  const byCrisis = ranked.reduce((acc, sim) => {
    acc[sim.crisisType] = acc[sim.crisisType] || [];
    acc[sim.crisisType].push(Number(sim.score || 0));
    return acc;
  }, {});

  const crisisNotes = Object.entries(byCrisis).map(([crisisType, scores]) => {
    const crisisAvg = scores.reduce((a, b) => a + b, 0) / scores.length;
    return `${crisisType} average score: ${crisisAvg.toFixed(2)}`;
  });

  const scoreInfo = scoreMeaning(avgScore, ranked[0]?.results?.finalMetrics ? Object.keys(ranked[0].results.finalMetrics).length : 0);

  return [
    `Comparison summary: ${ranked.length} simulations were compared with an average score of ${avgScore.toFixed(2)}.`,
    `Score unit: ${scoreInfo.explanation}`,
    `Best scenario: ${highest.crisisType} in ${highest.country} scored ${Number(highest.score || 0).toFixed(2)}.`,
    `Lowest scenario: ${lowest.crisisType} in ${lowest.country} scored ${Number(lowest.score || 0).toFixed(2)}.`,
    `Dispersion insight: Score spread is ${spread.toFixed(2)}, which suggests ${spread > 250 ? "high policy sensitivity" : "moderate policy sensitivity"}.`,
    `Crisis-type breakdown: ${crisisNotes.join("; ")}.`
  ].join("\n\n");
};

export const interpretSimulation = async (req, res) => {
  const simulation = await getSimulationById(req.params.id, req.user.id);
  if (!simulation) return res.status(404).json({ message: "Simulation not found" });

  return res.json({ interpretation: buildSimulationInterpretation(simulation) });
};

export const interpretComparison = async (req, res) => {
  const { ids = [] } = req.body;
  const sims = await getSimulationsByIds(ids, req.user.id);
  return res.json({ interpretation: buildComparisonInterpretation(sims) });
};

export const chatAssistant = async (req, res) => {
  const { message = "", simulationId, comparisonIds = [] } = req.body;
  const normalized = String(message).toLowerCase();

  if (normalized.includes("compare") || normalized.includes("comparison")) {
    const sims = await getSimulationsByIds(comparisonIds, req.user.id);
    return res.json({ reply: buildComparisonInterpretation(sims) });
  }

  if ((normalized.includes("interpret") || normalized.includes("explain")) && simulationId) {
    const sim = await getSimulationById(simulationId, req.user.id);
    if (!sim) return res.status(404).json({ message: "Simulation not found" });
    return res.json({ reply: buildSimulationInterpretation(sim) });
  }

  const userSims = await getUserSimulations(req.user.id);
  const latest = userSims[0];

  if (!latest) {
    return res.json({ reply: generalAssistantReply(message) });
  }

  if (normalized.includes("latest") || normalized.includes("recent") || normalized.includes("my simulation")) {
    return res.json({ reply: buildSimulationInterpretation(latest) });
  }

  return res.json({
    reply: generalAssistantReply(message)
  });
};
