import StatusBadge from "./StatusBadge";

export default function JobTable({ jobs, setSelectedJob }) {
  return (
    <table
      style={{
        width: "100%",
        borderCollapse: "collapse",
        marginTop: "20px",
      }}
    >
      <thead>
        <tr>
          <th>ID</th>
          <th>Dataset</th>
          <th>Algorithm</th>
          <th>Status</th>
          <th>Submitted</th>
        </tr>
      </thead>

      <tbody>
        {jobs.map((job) => (
          <tr
            key={job.id}
            onClick={() => setSelectedJob(job)}
            style={{
              cursor: "pointer",
            }}
          >
            <td>{job.id}</td>
            <td>{job.dataset}</td>
            <td>{job.algorithm}</td>
            <td>
              <StatusBadge status={job.status} />
            </td>
            <td>{new Date(job.created_at).toLocaleString()}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
