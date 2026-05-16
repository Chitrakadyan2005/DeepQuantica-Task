import pandas as pd
import json
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score
from sklearn.preprocessing import LabelEncoder
from datetime import datetime

# Load dataset
df = pd.read_csv("../datasets/mall-customers.csv")

# Encode gender
encoder = LabelEncoder()

df["Gender"] = encoder.fit_transform(df["Gender"])

# Features
X = df[["Annual Income (k$)", "Spending Score (1-100)"]]

# Train KMeans
kmeans = KMeans(
    n_clusters=5,
    random_state=42
)

clusters = kmeans.fit_predict(X)

# Metrics
inertia = kmeans.inertia_

silhouette = silhouette_score(X, clusters)

# Scatter plot data
scatter_data = []

for i in range(len(X)):
    scatter_data.append({
        "income": float(X.iloc[i]["Annual Income (k$)"]),
        "score": float(X.iloc[i]["Spending Score (1-100)"]),
        "cluster": int(clusters[i])
    })

# Elbow curve
elbow_data = []

for k in range(1, 10):
    model = KMeans(n_clusters=k, random_state=42)
    model.fit(X)

    elbow_data.append({
        "k": k,
        "inertia": float(model.inertia_)
    })

# Cluster profile
cluster_profile = []

for cluster in range(5):
    cluster_points = X[clusters == cluster]

    cluster_profile.append({
        "cluster": int(cluster),
        "avg_income": float(cluster_points["Annual Income (k$)"].mean()),
        "avg_score": float(cluster_points["Spending Score (1-100)"].mean())
    })

# Summary
summary = {
    "rows": int(df.shape[0]),
    "columns": int(df.shape[1]),
    "null_values": int(df.isnull().sum().sum())
}

def log(message):
    return f"{datetime.now().strftime('%H:%M:%S')} - {message}"

result = {
    "metrics": {
        "inertia": inertia,
        "silhouette_score": silhouette
    },

    "graph_data": {
        "cluster_scatter": scatter_data,
        "elbow_curve": elbow_data,
        "cluster_profile": cluster_profile
    },

    "summary": summary,

    "logs": [
    log("Loading dataset"),
    log("Encoding categorical values"),
    log("Training KMeans clustering model"),
    log("Generating cluster analysis"),
    log("Training completed")
]
}

print(json.dumps(result))