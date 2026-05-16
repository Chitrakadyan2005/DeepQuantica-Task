import { useEffect, useState } from "react";
import JobDetail from "./JobDetail";
import JobForm from "../components/JobForm";
import SystemStats from "../components/SystemStats";

import API from "../api/api";

import JobTable from "../components/JobTable";

export default function Dashboard() {

  const [jobs, setJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);

  async function fetchJobs() {
    try {

      const response = await API.get("/jobs");

      setJobs(response.data);

    } catch (err) {
      console.log(err);
    }
  }

  useEffect(() => {

    fetchJobs();

    const interval = setInterval(fetchJobs, 3000);

    return () => clearInterval(interval);

  }, []);

  return (
    <div
      style={{
        padding: "30px",
        fontFamily: "Arial",
      }}
    >
      <h1>DeepQuantica ML Dashboard</h1>

      <SystemStats jobs={jobs} />

      <JobForm fetchJobs={fetchJobs} />

      <JobTable
        jobs={jobs}
        setSelectedJob={setSelectedJob}
      />
      <JobDetail job={selectedJob} />
    </div>
  );
}