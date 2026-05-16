import MetricsChart from "../components/MetricsChart";
import RandomForestGraphs from "../components/RandomForestGraphs";
import KMeansGraphs from "../components/KMeansGraphs";
import RegressionGraphs from "../components/RegressionGraphs";

export default function JobDetail({ job }) {
  if (!job) {
    return <p>Select a job</p>;
  }

  return (
    <div
      className="job-card"
      style={{
        marginTop: "30px",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "12px",
      }}
    >
      <h2>Job #{job.id}</h2>

      <p>
        <strong>Dataset:</strong> {job.dataset}
      </p>

      <p>
        <strong>Algorithm:</strong> {job.algorithm}
      </p>

      <p>
        <strong>Status:</strong> {job.status}
      </p>

      <h3>Metrics</h3>

      <pre>{JSON.stringify(job.metrics, null, 2)}</pre>

      <MetricsChart metrics={job.metrics} />

      {job.algorithm === "random_forest" && (
        <RandomForestGraphs graphData={job.graph_data} />
      )}

      {job.algorithm === "kmeans" && (
        <KMeansGraphs graphData={job.graph_data} />
      )}

      {job.algorithm === "linear_regression" && (
        <RegressionGraphs graphData={job.graph_data} />
      )}

      <h3>Logs</h3>

      <ul>
        {job.logs?.map((log, index) => (
          <li key={index}>{log}</li>
        ))}
      </ul>
    </div>
  );
}
