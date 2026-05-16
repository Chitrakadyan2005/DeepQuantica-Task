import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

export default function RegressionGraphs({
  graphData,
}) {

  if (!graphData) return null;

  return (
    <>
      {/* PREDICTED VS ACTUAL */}

      <div
        style={{
          width: "100%",
          height: 350,
          marginTop: "30px",
        }}
      >
        <h3>Predicted vs Actual</h3>

        <ResponsiveContainer>
          <ScatterChart>
            <CartesianGrid />

            <XAxis
              type="number"
              dataKey="actual"
              name="Actual"
            />

            <YAxis
              type="number"
              dataKey="predicted"
              name="Predicted"
            />

            <Tooltip />

            <Scatter
              data={graphData.predicted_vs_actual}
              fill="#3b82f6"
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* RESIDUAL PLOT */}

      <div
        style={{
          width: "100%",
          height: 320,
          marginTop: "50px",
        }}
      >
        <h3>Residual Plot</h3>

        <ResponsiveContainer>
          <LineChart
            data={graphData.residual_plot}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="actual" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="residual"
              stroke="#10b981"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}