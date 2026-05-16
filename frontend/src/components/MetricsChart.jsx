import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function MetricsChart({ metrics }) {

  if (!metrics) return null;

  const data = Object.keys(metrics).map((key) => ({
    name: key,
    value: metrics[key],
  }));

  return (
    <div
      style={{
        width: "100%",
        height: 300,
        marginTop: "20px",
      }}
    >
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="value" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}