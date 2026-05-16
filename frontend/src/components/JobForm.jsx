import { useState } from "react";

import API from "../api/api";

export default function JobForm({ fetchJobs }) {

  const [dataset, setDataset] = useState("titanic");

  const [params, setParams] = useState({
    split: 0.8,
    k: 5,
  });

  function getAlgorithm() {

    if (dataset === "titanic") {
      return "random_forest";
    }

    if (dataset === "house-prices") {
      return "linear_regression";
    }

    if (dataset === "mall-customers") {
      return "kmeans";
    }

    return "";
  }

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      const body = {
        dataset,
        algorithm: getAlgorithm(),
        params:
          dataset === "mall-customers"
            ? { k: params.k }
            : { split: params.split },
      };

      await API.post("/jobs", body);

      fetchJobs();

      alert("Job submitted!");

    } catch (err) {
      console.log(err);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: "30px",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "12px",
      }}
    >
      <h2>Submit ML Job</h2>

      <div style={{ marginBottom: "15px" }}>
        <label>Dataset</label>

        <br />

        <select
          value={dataset}
          onChange={(e) => setDataset(e.target.value)}
        >
          <option value="titanic">
            Titanic
          </option>

          <option value="house-prices">
            House Prices
          </option>

          <option value="mall-customers">
            Mall Customers
          </option>
        </select>
      </div>

      <div style={{ marginBottom: "15px" }}>
        <label>Algorithm</label>

        <br />

        <input
          value={getAlgorithm()}
          disabled
        />
      </div>

      {dataset !== "mall-customers" && (
        <div style={{ marginBottom: "15px" }}>
          <label>Train/Test Split</label>

          <br />

          <input
            type="number"
            step="0.1"
            value={params.split}
            onChange={(e) =>
              setParams({
                ...params,
                split: e.target.value,
              })
            }
          />
        </div>
      )}

      {dataset === "mall-customers" && (
        <div style={{ marginBottom: "15px" }}>
          <label>Clusters (k)</label>

          <br />

          <input
            type="number"
            value={params.k}
            onChange={(e) =>
              setParams({
                ...params,
                k: e.target.value,
              })
            }
          />
        </div>
      )}

      <button type="submit">
        Submit Job
      </button>
    </form>
  );
}