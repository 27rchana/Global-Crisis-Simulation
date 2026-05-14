import Simulation from "../models/Simulation.js";
import simulationService from "../services/simulationService.js";
import PDFDocument from "pdfkit";
import dbSingleton from "../config/dbSingleton.js";
import { memoryStore } from "../services/memoryStore.js";

export const runSimulation = async (req, res) => {
  try {
    const result = await simulationService.run(req.body, req.user);
    return res.status(201).json(result);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
};

export const getMySimulations = async (req, res) => {
  const simulations = dbSingleton.isMemoryMode()
    ? memoryStore.findSimulationsByUserId(req.user.id).slice(0, 30)
    : await Simulation.find({ userId: req.user.id }).sort({ createdAt: -1 }).limit(30);
  return res.json(simulations);
};

export const compareSimulations = async (req, res) => {
  const { ids = [] } = req.body;
  const simulations = dbSingleton.isMemoryMode()
    ? memoryStore.findManyByIdsForUser(ids, req.user.id)
    : await Simulation.find({ _id: { $in: ids }, userId: req.user.id });
  return res.json(
    simulations.map((s) => ({
      id: s._id,
      crisisType: s.crisisType,
      score: s.score,
      country: s.country,
      createdAt: s.createdAt
    }))
  );
};

export const exportSimulationReport = async (req, res) => {
  const sim = dbSingleton.isMemoryMode()
    ? memoryStore.findSimulationByIdForUser(req.params.id, req.user.id)
    : await Simulation.findOne({ _id: req.params.id, userId: req.user.id });
  if (!sim) return res.status(404).json({ message: "Simulation not found" });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=simulation-${sim._id}.pdf`);

  const doc = new PDFDocument({ margin: 40 });
  doc.pipe(res);

  doc.fontSize(18).text("GLOBAL CRISIS SIMULATION REPORT", { underline: true });
  doc.moveDown();
  doc.fontSize(11).text(`Simulation ID: ${sim._id}`);
  doc.text(`Crisis Type: ${sim.crisisType}`);
  doc.text(`Country: ${sim.country}`);
  doc.text(`Duration: ${sim.duration} years`);
  doc.text(`Score: ${sim.score}`);
  doc.moveDown();
  doc.fontSize(13).text("Final Metrics");

  Object.entries(sim.results?.finalMetrics || {}).forEach(([key, value]) => {
    doc.fontSize(11).text(`${key}: ${value}`);
  });

  doc.moveDown();
  doc.fontSize(13).text("Yearly Timeline");
  (sim.results?.history || []).forEach((row) => {
    const eventLabel = row.event ? ` | Event: ${row.event}` : "";
    doc.fontSize(9).text(`Year ${row.year}: ${JSON.stringify(row.metrics)}${eventLabel}`);
  });

  doc.end();
};

export const getAllSimulations = async (_req, res) => {
  const sims = dbSingleton.isMemoryMode() ? memoryStore.findAllSimulations().slice(0, 100) : await Simulation.find().sort({ createdAt: -1 }).limit(100);
  return res.json(sims);
};
