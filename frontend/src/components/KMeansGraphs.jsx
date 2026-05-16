import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ScatterChart,
  Scatter,
} from "recharts";

export default function KMeansGraphs({
  graphData,
}) {

  if (!graphData) return null;

  return (
    <>
      {/* ELBOW CURVE */}

      <div
        style={{
          width: "100%",
          height: 320,
          marginTop: "30px",
        }}
      >
        <h3>Elbow Curve</h3>

        <ResponsiveContainer>
          <LineChart
            data={graphData.elbow_curve}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="k"
              label={{
                value: "Clusters (k)",
                position: "insideBottom",
                offset: -5,
              }}
            />

            <YAxis
              label={{
                value: "Inertia",
                angle: -90,
                position: "insideLeft",
              }}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="inertia"
              stroke="#10b981"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* CLUSTER SCATTER */}

      <div
        style={{
          width: "100%",
          height: 350,
          marginTop: "50px",
        }}
      >
        <h3>Cluster Scatter Plot</h3>

        <ResponsiveContainer>
          <ScatterChart>
            <CartesianGrid />

            <XAxis
              type="number"
              dataKey="income"
              name="Income"
            />

            <YAxis
              type="number"
              dataKey="score"
              name="Score"
            />

            <Tooltip />

            <Scatter
              data={graphData.cluster_scatter}
              fill="#3b82f6"
            />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}