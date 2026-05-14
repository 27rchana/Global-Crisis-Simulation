import { createContext, useContext, useMemo, useState } from "react";
import api from "../hooks/useApi";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const SimulationContext = createContext(null);

export const SimulationProvider = ({ children }) => {
  const [activeSimulation, setActiveSimulation] = useState(null);
  const [simulations, setSimulations] = useState([]);
  const [leaderboard, setLeaderboard] = useState([]);
  const [comparison, setComparison] = useState([]);
  const [roleFeatures, setRoleFeatures] = useState(null);
  const [simulationInterpretation, setSimulationInterpretation] = useState("");
  const [comparisonInterpretation, setComparisonInterpretation] = useState("");

  const value = useMemo(
    () => ({
      activeSimulation,
      simulations,
      leaderboard,
      comparison,
      roleFeatures,
      simulationInterpretation,
      comparisonInterpretation,
      async runSimulation(payload) {
        const { data } = await api.post("/simulations/run", payload);
        setActiveSimulation(data);
        return data;
      },
      async loadMine() {
        const { data } = await api.get("/simulations/mine");
        setSimulations(data);
      },
      async loadLeaderboard() {
        const { data } = await api.get("/leaderboard");
        setLeaderboard(data);
      },
      async compare(ids) {
        const { data } = await api.post("/simulations/compare", { ids });
        setComparison(data);
      },
      async interpretSimulation(id) {
        const { data } = await api.post(`/insights/interpret/simulation/${id}`);
        setSimulationInterpretation(data.interpretation || "");
        return data.interpretation || "";
      },
      async interpretComparison(ids) {
        const { data } = await api.post("/insights/interpret/comparison", { ids });
        setComparisonInterpretation(data.interpretation || "");
        return data.interpretation || "";
      },
      async askAssistant(payload) {
        const { data } = await api.post("/insights/chat", payload);
        return data.reply || "";
      },
      async loadRoleFeatures() {
        const { data } = await api.get("/roles/features");
        setRoleFeatures(data);
      },
      exportReport(id) {
        window.open(`${API_BASE_URL}/simulations/${id}/export`, "_blank");
      }
    }),
    [activeSimulation, simulations, leaderboard, comparison, roleFeatures, simulationInterpretation, comparisonInterpretation]
  );

  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>;
};

export const useSimulation = () => useContext(SimulationContext);
