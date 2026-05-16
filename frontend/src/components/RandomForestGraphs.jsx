import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

export default function RandomForestGraphs({
  graphData,
}) {

  if (!graphData) return null;

  return (
    <>
      {/* ROC CURVE */}

      <div
        style={{
          width: "100%",
          height: 320,
          marginTop: "30px",
        }}
      >
        <h3>ROC Curve</h3>

        <ResponsiveContainer>
          <LineChart
            data={graphData.roc_curve}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis
              dataKey="fpr"
              label={{
                value: "False Positive Rate",
                position: "insideBottom",
                offset: -5,
              }}
            />

            <YAxis
              label={{
                value: "True Positive Rate",
                angle: -90,
                position: "insideLeft",
              }}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="tpr"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* FEATURE IMPORTANCE */}

      <div
        style={{
          width: "100%",
          height: 320,
          marginTop: "50px",
        }}
      >
        <h3>Feature Importance</h3>

        <ResponsiveContainer>
          <BarChart
            data={graphData.feature_importance}
          >
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="feature" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="importance"
              fill="#10b981"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </>
  );
}