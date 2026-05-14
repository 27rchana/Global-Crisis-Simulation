import { useEffect, useMemo, useState } from "react";
import AlertsPanel from "../components/AlertsPanel";
import Card from "../components/Card";
import ChartsPanel from "../components/ChartsPanel";
import MetricsPanel from "../components/MetricsPanel";
import Navbar from "../components/Navbar";
import PolicyControls from "../components/PolicyControls";
import RoleFeaturesPanel from "../components/RoleFeaturesPanel";
import ChatbotPanel from "../components/ChatbotPanel";
import { useSimulation } from "../context/SimulationContext";

const countries = ["USA", "India", "Germany", "Japan", "Brazil", "South Africa"];

const defaults = {
  pandemic: { lockdown: 50, vaccination: 50, travelBan: 50, healthcareBudget: 50 },
  climate: { carbonTax: 50, renewableInvestment: 50, industrialRestrictions: 50 },
  economic: { interestRate: 50, taxCuts: 50, stimulusSpending: 50 },
  conflict: { defenseBudget: 50, diplomacyEffort: 50, tradeSanctions: 50 }
};

const Dashboard = ({ user, onLogout, theme, onToggleTheme }) => {
  const {
    activeSimulation,
    simulations,
    leaderboard,
    comparison,
    roleFeatures,
    simulationInterpretation,
    comparisonInterpretation,
    runSimulation,
    loadMine,
    loadLeaderboard,
    loadRoleFeatures,
    compare,
    exportReport,
    interpretSimulation,
    interpretComparison,
    askAssistant
  } = useSimulation();

  const [crisisType, setCrisisType] = useState("pandemic");
  const [country, setCountry] = useState("USA");
  const [duration, setDuration] = useState(10);
  const [difficulty, setDifficulty] = useState("balanced");
  const [policies, setPolicies] = useState(defaults.pandemic);
  const [liveHistory, setLiveHistory] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    setPolicies(defaults[crisisType]);
  }, [crisisType]);

  useEffect(() => {
    loadMine();
    loadLeaderboard();
    loadRoleFeatures();
  }, [loadMine, loadLeaderboard, loadRoleFeatures]);

  useEffect(() => {
    if (!activeSimulation?.results?.history?.length) return;
    setLiveHistory([]);
    let index = 0;
    const allHistory = activeSimulation.results.history;
    const timer = setInterval(() => {
      setLiveHistory(allHistory.slice(0, index + 1));
      index += 1;
      if (index >= allHistory.length) clearInterval(timer);
    }, 250);
    return () => clearInterval(timer);
  }, [activeSimulation]);

  const latestMetrics = useMemo(() => liveHistory[liveHistory.length - 1]?.metrics || {}, [liveHistory]);
  const activeScore = activeSimulation?.score || 0;

  const onRunSimulation = () => {
    runSimulation({
      crisisType,
      country,
      duration,
      difficulty,
      policies
    });
  };

  const toggleCompare = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={onLogout} theme={theme} onToggleTheme={onToggleTheme} />

      <div className="dashboard-layout">
        <div className="left-column">
          <Card title="Simulation Setup">
            <div className="form-grid">
              <label>
                Crisis type
                <select value={crisisType} onChange={(event) => setCrisisType(event.target.value)}>
                  <option value="pandemic">Pandemic Simulation</option>
                  <option value="climate">Climate Crisis Simulation</option>
                  <option value="economic">Economic Crash Simulation</option>
                  <option value="conflict">Geopolitical Conflict Simulation</option>
                </select>
              </label>
              <label>
                Country
                <select value={country} onChange={(event) => setCountry(event.target.value)}>
                  {countries.map((entry) => (
                    <option key={entry}>{entry}</option>
                  ))}
                </select>
              </label>
              <label>
                Duration (years)
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={duration}
                  onChange={(event) => setDuration(Number(event.target.value))}
                />
              </label>
              <label>
                Strategy
                <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
                  <option value="aggressive">Aggressive</option>
                  <option value="balanced">Balanced</option>
                  <option value="conservative">Conservative</option>
                </select>
              </label>
            </div>
          </Card>

          <Card title="Policy Controls">
            <PolicyControls crisisType={crisisType} policies={policies} onChange={setPolicies} />
            <div className="actions-row">
              <button className="btn btn-primary" onClick={onRunSimulation}>
                Run Simulation
              </button>
            </div>
          </Card>

          <Card title="Saved Simulations">
            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Select</th>
                    <th>Crisis</th>
                    <th>Country</th>
                    <th>Score</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {simulations.map((sim) => (
                    <tr key={sim._id}>
                      <td>
                        <input type="checkbox" checked={selectedIds.includes(sim._id)} onChange={() => toggleCompare(sim._id)} />
                      </td>
                      <td>{sim.crisisType}</td>
                      <td>{sim.country}</td>
                      <td>{Number(sim.score || 0).toFixed(1)}</td>
                      <td>
                        <div className="row-actions">
                          <button className="btn btn-secondary btn-sm" onClick={() => exportReport(sim._id)}>
                            PDF
                          </button>
                          <button className="btn btn-secondary btn-sm" onClick={() => interpretSimulation(sim._id)}>
                            Interpret
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="actions-row">
              <button className="btn btn-secondary" onClick={() => compare(selectedIds)}>
                Compare Selected
              </button>
              <button className="btn btn-secondary" onClick={() => interpretComparison(selectedIds)}>
                Interpret Comparison
              </button>
            </div>
          </Card>

          <Card title="Simulation Interpretation">
            {simulationInterpretation ? (
              <pre className="interpretation-text">{simulationInterpretation}</pre>
            ) : (
              <p className="muted">Select any saved simulation and click Interpret to get a detailed explanation.</p>
            )}
          </Card>

          <Card title="Comparison Results">
            <div className="comparison-list">
              {comparison.map((item) => (
                <article className="comparison-item" key={item.id}>
                  <p>{item.crisisType}</p>
                  <p>{item.country}</p>
                  <strong>{Number(item.score || 0).toFixed(1)}</strong>
                </article>
              ))}
              {!comparison.length ? <p className="muted">Select simulations and compare to view results.</p> : null}
            </div>
          </Card>

          <Card title="Comparison Interpretation">
            {comparisonInterpretation ? (
              <pre className="interpretation-text">{comparisonInterpretation}</pre>
            ) : (
              <p className="muted">Compare simulations and click Interpret Comparison for a detailed comparative analysis.</p>
            )}
          </Card>
        </div>

        <aside className="right-column">
          <Card title="Metrics Summary">
            <MetricsPanel latestMetrics={latestMetrics} score={activeScore} />
          </Card>

          <Card title="Charts">
            <ChartsPanel history={liveHistory} />
          </Card>

          <Card title="Alerts">
            <AlertsPanel latestMetrics={latestMetrics} />
          </Card>

          <Card title="Role Features">
            <RoleFeaturesPanel data={roleFeatures} />
          </Card>

          <Card title="AI Chat Assistant">
            <ChatbotPanel onAsk={askAssistant} simulationId={activeSimulation?._id} comparisonIds={selectedIds} />
          </Card>

          <Card title="Leaderboard">
            <ul className="leaderboard-list">
              {leaderboard.map((item, index) => (
                <li key={item._id}>
                  <span>#{index + 1}</span>
                  <span>{item.crisisType}</span>
                  <span>{item.country}</span>
                  <strong>{Number(item.score || 0).toFixed(1)}</strong>
                </li>
              ))}
              {!leaderboard.length ? <li className="muted">No leaderboard records yet.</li> : null}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;
