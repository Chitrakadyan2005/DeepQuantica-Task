const express = require("express");
const cors = require("cors");

const jobsRoutes = require("./routes/jobs");
require("./db/db"); // initializes database

const app = express();

app.use(cors());
app.use(express.json());

app.use("/jobs", jobsRoutes);

app.get("/", (req, res) => {
  res.send("DeepQuantica ML Platform Backend Running");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});