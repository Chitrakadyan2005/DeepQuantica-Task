const db = require("../db/db");

const getRunningJobsCount = () => {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT COUNT(*) as count
      FROM jobs
      WHERE status = 'running'
    `;

    db.get(query, [], (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row.count);
      }
    });
  });
};

const getQueuedJobs = () => {
  return new Promise((resolve, reject) => {
    const query = `
      SELECT * FROM jobs
      WHERE status = 'queued'
      ORDER BY created_at ASC
    `;

    db.all(query, [], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
};

const updateJobStatus = (id, status) => {
  return new Promise((resolve, reject) => {
    const query = `
      UPDATE jobs
      SET status = ?
      WHERE id = ?
    `;

    db.run(query, [status, id], function (err) {
      if (err) {
        reject(err);
      } else {
        resolve();
      }
    });
  });
};

module.exports = {
  getRunningJobsCount,
  getQueuedJobs,
  updateJobStatus,
};