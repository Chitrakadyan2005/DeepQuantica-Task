# 🚀 DeepQuantica – Mini ML Training Platform

DeepQuantica is a full-stack machine learning job orchestration platform that allows users to submit ML training jobs, process them asynchronously through a background worker, and visualize real ML metrics and graphs in a live dashboard.

Built using **React.js, Node.js, SQLite, Python, and Scikit-learn**, the platform simulates how real ML systems handle queued training jobs and experiment tracking.

---

# ✨ Features

## 🧠 ML Job Submission
✅ Dataset dropdown with auto-selected algorithms  
✅ Hyperparameter inputs  
✅ Async job queue system  
✅ Jobs stored in SQLite with live statuses  

---

## ⚙️ Background Worker System
✅ Continuous queue polling  
✅ Maximum 2 concurrent running jobs  
✅ Automatic preprocessing  
✅ Missing value handling  
✅ Categorical encoding  
✅ Real ML training execution  

---

## 📊 Live Dashboard
✅ Real-time status updates  
✅ Live polling without refresh  
✅ Running / Queued / Completed system stats  
✅ Interactive ML result visualization  

---

# 🤖 Implemented ML Algorithms

## 1️⃣ Random Forest Classification
Dataset: `titanic.csv`

### Metrics
- Accuracy
- Precision
- Recall
- F1 Score

### Visualizations
- ROC Curve
- Feature Importance Graph

---

## 2️⃣ Linear Regression
Dataset: `house-prices.csv`

### Metrics
- R² Score
- Mean Squared Error
- Mean Absolute Error

### Visualizations
- Predicted vs Actual Graph
- Residual Plot

---

## 3️⃣ K-Means Clustering
Dataset: `mall-customers.csv`

### Metrics
- Inertia
- Silhouette Score

### Visualizations
- Elbow Curve
- Cluster Scatter Plot

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Vite
- Axios
- Recharts

## Backend
- Node.js
- Express.js
- SQLite

## Machine Learning
- Python
- Pandas
- Scikit-learn

---

# ⚡ System Workflow

```txt
Frontend submits ML job
        ↓
Backend stores queued job in SQLite
        ↓
Background worker polls queued jobs
        ↓
Worker executes Python ML script
        ↓
Model trains using Scikit-learn
        ↓
Metrics + graph data generated
        ↓
Results stored in SQLite
        ↓
Frontend polls API every 3 seconds
        ↓
Dashboard updates live
```

---

## 📂 Project Structure

```bash
frontend/
│
├── src/
│   ├── api/
│   │   └── api.js
│   │
│   ├── components/
│   │   ├── JobForm.jsx
│   │   ├── JobTable.jsx
│   │   ├── StatusBadge.jsx
│   │   ├── SystemStats.jsx
│   │   ├── MetricsChart.jsx
│   │   ├── RandomForestGraphs.jsx
│   │   ├── RegressionGraphs.jsx
│   │   └── KMeansGraphs.jsx
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   └── JobDetail.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
│
backend/
│
├── controllers/
│   └── jobsController.js
│
├── routes/
│   └── jobsRoutes.js
│
├── services/
│   ├── mlRunner.js
│   └── queueService.js
│
├── ml/
│   ├── train_random_forest.py
│   ├── train_regression.py
│   └── train_kmeans.py
│
├── datasets/
│   ├── titanic.csv
│   ├── house-prices.csv
│   └── mall-customers.csv
│
├── db/
│   └── database.sqlite
│
├── worker.js
├── server.js
└── package.json
```

# 📌 Screens Included

## Screen 1 — Submit Job
- Dataset dropdown
- Auto-selected algorithm
- Hyperparameter inputs
- Job submission system

---

## Screen 2 — Dashboard
- Job table
- Live status badges
- System statistics bar
- Submitted timestamps

---

## Screen 3 — Job Details
- Dataset summary
- Metrics
- Interactive graphs
- Timestamped logs

# ⚠️ Note

This project currently runs locally because the ML worker system, Python execution layer, and SQLite database are tightly coupled with the backend runtime environment.

Frontend and backend can be deployed separately with environment variable configuration for production usage.

# 🔌 API Setup

Frontend communicates with backend using Axios.

## API Base URL

```js
http://localhost:5000
```

---

# ⚙️ Setup Instructions

## Backend Setup

```bash
cd backend
npm install
node server.js
```

Run worker separately:

```bash
node worker.js
```

Install Python dependencies:

```bash
pip install pandas scikit-learn
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
