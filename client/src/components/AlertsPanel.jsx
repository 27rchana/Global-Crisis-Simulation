const AlertsPanel = ({ latestMetrics = {} }) => {
  const alerts = Object.entries(latestMetrics)
    .filter(([, value]) => typeof value === "number" && (value < 20 || value > 90))
    .map(([key, value]) => `${key}: ${Number(value).toFixed(1)}`);

  return (
    <div className="alerts-list">
      {alerts.length ? (
        alerts.map((item) => (
          <div className="alert-item" key={item}>
            {item}
          </div>
        ))
      ) : (
        <p className="muted">No high-priority alerts.</p>
      )}
    </div>
  );
};

export default AlertsPanel;