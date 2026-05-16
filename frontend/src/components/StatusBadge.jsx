export default function StatusBadge({ status }) {

  let bg = "#999";

  if (status === "queued") {
    bg = "#f39c12";
  }

  else if (status === "running") {
    bg = "#3498db";
  }

  else if (status === "completed") {
    bg = "#2ecc71";
  }

  else if (status === "failed") {
    bg = "#e74c3c";
  }

  return (
    <span
      style={{
        background: bg,
        color: "white",
        padding: "6px 12px",
        borderRadius: "8px",
        fontSize: "13px",
        fontWeight: "bold",
      }}
    >
      {status}
    </span>
  );
}