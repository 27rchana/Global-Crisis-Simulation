const MetricsPanel = ({ latestMetrics = {}, score = 0 }) => {
  const entries = Object.entries(latestMetrics).filter(([, value]) => typeof value === "number");

  return (
    <div className="metrics-wrap">
      <p className="muted metrics-note">Score unit: composite points (not percentage)</p>
      <div className="metrics-grid">
      <article className="metric-tile metric-tile--score">
        <p>Performance score</p>
        <strong>{Number(score || 0).toFixed(1)}</strong>
      </article>
      {entries.slice(0, 6).map(([key, value]) => (
        <article className="metric-tile" key={key}>
          <p>{key}</p>
          <strong>{Number(value).toFixed(1)}</strong>
        </article>
      ))}
      {!entries.length ? <p className="muted">Run a simulation to see metrics.</p> : null}
      </div>
    </div>
  );
};

export default MetricsPanel;
