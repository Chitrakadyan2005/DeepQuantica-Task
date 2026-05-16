export default function SystemStats({ jobs }) {

  const running = jobs.filter(
    (job) => job.status === "running"
  ).length;

  const queued = jobs.filter(
    (job) => job.status === "queued"
  ).length;

  const completed = jobs.filter(
    (job) => job.status === "completed"
  ).length;

  return (
    <div
      style={{
        display: "flex",
        gap: "10px",
        marginBottom: "20px",
      }}
    >
      <StatCard
        title="Running"
        value={running}
        color="#3498db"
      />

      <StatCard
        title="Queued"
        value={queued}
        color="#f39c12"
      />

      <StatCard
        title="Completed"
        value={completed}
        color="#2ecc71"
      />
    </div>
  );
}

function StatCard({
  title,
  value,
  color,
}) {
  return (
    <div
      style={{
        background: "#111827",
        padding: "22px",
        borderRadius: "18px",
        minWidth: "160px",
        border: `1px solid ${color}`,
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#94a3b8",
          fontSize: "14px",
        }}
      >
        {title}
      </p>

      <h2
        style={{
          margin: "10px 0 0",
          color,
        }}
      >
        {value}
      </h2>
    </div>
  );
}