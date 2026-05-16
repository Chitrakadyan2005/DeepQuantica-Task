const db = require("../db/db");

const createJob = (req, res) => {
  const { dataset, algorithm, params } = req.body;

  if (!dataset || !algorithm) {
    return res.status(400).json({
      message: "Dataset and algorithm are required",
    });
  }

  const query = `
    INSERT INTO jobs (dataset, algorithm, params)
    VALUES (?, ?, ?)
  `;

  db.run(
    query,
    [dataset, algorithm, JSON.stringify(params || {})],
    function (err) {
      if (err) {
        return res.status(500).json({
          message: "Failed to create job",
          error: err.message,
        });
      }

      res.status(201).json({
        message: "Job created successfully",
        jobId: this.lastID,
      });
    }
  );
};

const getJobs = (req, res) => {
  const query = `
    SELECT * FROM jobs
    ORDER BY created_at DESC
  `;

  db.all(query, [], (err, rows) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch jobs",
      });
    }

    const formattedRows = rows.map((job) => ({
      ...job,
      params: job.params ? JSON.parse(job.params) : {},
      metrics: job.metrics ? JSON.parse(job.metrics) : null,
      graph_data: job.graph_data
        ? JSON.parse(job.graph_data)
        : null,
      summary: job.summary ? JSON.parse(job.summary) : null,
      logs: job.logs ? JSON.parse(job.logs) : [],
    }));

    res.json(formattedRows);
  });
};

const getJobById = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT * FROM jobs
    WHERE id = ?
  `;

  db.get(query, [id], (err, row) => {
    if (err) {
      return res.status(500).json({
        message: "Failed to fetch job",
      });
    }

    if (!row) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    const formattedJob = {
      ...row,
      params: row.params ? JSON.parse(row.params) : {},
      metrics: row.metrics ? JSON.parse(row.metrics) : null,
      graph_data: row.graph_data
        ? JSON.parse(row.graph_data)
        : null,
      summary: row.summary ? JSON.parse(row.summary) : null,
      logs: row.logs ? JSON.parse(row.logs) : [],
    };

    res.json(formattedJob);
  });
};

module.exports = {
  createJob,
  getJobs,
  getJobById,
};