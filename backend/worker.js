const {
  getRunningJobsCount,
  getQueuedJobs,
  updateJobStatus,
} = require("./services/queueService");

const db = require("./db/db");

const { runMLJob } = require("./services/mlRunner");

const MAX_RUNNING_JOBS = 2;

async function processJobs() {
  try {
    const runningCount = await getRunningJobsCount();

    if (runningCount >= MAX_RUNNING_JOBS) {
      console.log("Max running jobs reached");
      return;
    }

    const queuedJobs = await getQueuedJobs();

    if (queuedJobs.length === 0) {
      console.log("No queued jobs");
      return;
    }

    const availableSlots = MAX_RUNNING_JOBS - runningCount;

    const jobsToRun = queuedJobs.slice(0, availableSlots);

    for (const job of jobsToRun) {

      console.log(`Starting job ${job.id}`);

      await updateJobStatus(job.id, "running");

      runMLJob(job)

        .then((result) => {

          const query = `
            UPDATE jobs
            SET
              status = ?,
              metrics = ?,
              graph_data = ?,
              summary = ?,
              logs = ?
            WHERE id = ?
          `;

          db.run(
            query,
            [
              "completed",
              JSON.stringify(result.metrics),
              JSON.stringify(result.graph_data),
              JSON.stringify(result.summary),
              JSON.stringify(result.logs),
              job.id,
            ],

            (err) => {
              if (err) {
                console.log("DB update error:", err.message);
              } else {
                console.log(`Completed job ${job.id}`);
              }
            }
          );
        })

        .catch(async (err) => {

          console.log("ML job failed:", err.message);

          await updateJobStatus(job.id, "failed");
        });
    }

  } catch (err) {
    console.log("Worker error:", err.message);
  }
}

setInterval(processJobs, 5000);

console.log("Worker started...");