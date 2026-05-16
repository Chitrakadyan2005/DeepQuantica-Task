const { exec } = require("child_process");
const path = require("path");

function runMLJob(job) {
  return new Promise((resolve, reject) => {
    let scriptName = "";

    if (job.algorithm === "random_forest") {
      scriptName = "train_random_forest.py";
    }

    else if (job.algorithm === "linear_regression") {
      scriptName = "train_regression.py";
    }

    else if (job.algorithm === "kmeans") {
      scriptName = "train_kmeans.py";
    }

    const scriptPath = path.join(
      __dirname,
      "../ml",
      scriptName
    );

    exec(
      `python "${scriptPath}"`,
      { cwd: path.join(__dirname, "../ml") },

      (error, stdout, stderr) => {
        if (error) {
          reject(error);
          return;
        }

        if (stderr) {
          console.log(stderr);
        }

        try {
          const parsedOutput = JSON.parse(stdout);

          resolve(parsedOutput);

        } catch (err) {
          reject(err);
        }
      }
    );
  });
}

module.exports = { runMLJob };