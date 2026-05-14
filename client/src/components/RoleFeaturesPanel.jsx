const renderDetails = (details, role) => {
  if (!details) return <p className="muted">No role-specific data available yet.</p>;

  if (role === "student") {
    return (
      <div className="role-grid">
        <p>
          <strong>Practice target:</strong> {details.practiceTarget}
        </p>
        <p>
          <strong>Recommended order:</strong> {(details.recommendedPracticeOrder || []).join(", ")}
        </p>
      </div>
    );
  }

  if (role === "professor") {
    return (
      <div className="role-grid">
        <p>
          <strong>Cohort runs:</strong> {details.cohortRuns}
        </p>
        <p>
          <strong>Cohort average:</strong> {Number(details.cohortAverageScore || 0).toFixed(1)}
        </p>
      </div>
    );
  }

  if (role === "researcher") {
    return (
      <div className="role-grid">
        <p>
          <strong>Dataset size:</strong> {details.datasetSize}
        </p>
        <p>
          <strong>Score variance hint:</strong> {Number(details.scoreVarianceHint || 0).toFixed(1)}
        </p>
      </div>
    );
  }

  return (
    <div className="role-grid">
      <p>
        <strong>Total users:</strong> {details.totalUsers}
      </p>
      <p>
        <strong>Total simulations:</strong> {details.totalSimulations}
      </p>
    </div>
  );
};

const RoleFeaturesPanel = ({ data }) => {
  if (!data) return <p className="muted">Loading role-specific features...</p>;

  return (
    <div className="role-features-wrap">
      <h4 className="chart-title">{data.title}</h4>
      <ul className="role-actions-list">
        {(data.actions || []).map((action) => (
          <li key={action}>{action}</li>
        ))}
      </ul>
      {renderDetails(data.details, data.role)}
      <div className="role-common">
        <span>Runs: {data.common?.totalRuns ?? 0}</span>
        <span>Avg score: {Number(data.common?.averageScore || 0).toFixed(1)}</span>
        <span>Band: {data.common?.strongestBand || "N/A"}</span>
      </div>
    </div>
  );
};

export default RoleFeaturesPanel;
