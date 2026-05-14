import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const palette = ["#ffd100", "#d9ff3f", "#8eff00", "#f5f56b", "#9eff84", "#ffe866"];

const ChartsPanel = ({ history = [] }) => {
  const latestMetrics = history[history.length - 1]?.metrics || {};
  const lineData = history.map((row) => ({ year: row.year, ...row.metrics }));
  const metricKeys = Object.keys(latestMetrics).filter((key) => typeof latestMetrics[key] === "number");
  const radarData = metricKeys.map((key) => ({ metric: key, value: Number(latestMetrics[key] || 0) }));

  return (
    <div className="charts-wrap">
      <div className="chart-section">
        <h4 className="chart-title">Trend analysis</h4>
        <div className="chart-box">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              {metricKeys.map((key, index) => (
                <Line key={key} type="monotone" dataKey={key} stroke={palette[index % palette.length]} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="chart-section">
        <h4 className="chart-title">Current distribution</h4>
        <div className="chart-box">
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="metric" />
              <Radar dataKey="value" stroke="#d9ff3f" fill="#d9ff3f" fillOpacity={0.3} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ChartsPanel;
