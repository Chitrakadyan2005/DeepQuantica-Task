import pandas as pd
import json
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    roc_curve
)
from sklearn.preprocessing import LabelEncoder
from datetime import datetime

# Load dataset
df = pd.read_csv("../datasets/titanic.csv")

# Handle missing values
df["Age"] = df["Age"].fillna(df["Age"].median())
df["Embarked"] = df["Embarked"].fillna(df["Embarked"].mode()[0])

# Encode categorical columns
encoder = LabelEncoder()

df["Sex"] = encoder.fit_transform(df["Sex"])
df["Embarked"] = encoder.fit_transform(df["Embarked"])

# Select features
features = ["Pclass", "Sex", "Age", "Fare", "Embarked"]

X = df[features]
y = df["Survived"]

# Train test split
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

# Train model
model = RandomForestClassifier()

model.fit(X_train, y_train)

# Predictions
y_pred = model.predict(X_test)

# Metrics
accuracy = accuracy_score(y_test, y_pred)
precision = precision_score(y_test, y_pred)
recall = recall_score(y_test, y_pred)
f1 = f1_score(y_test, y_pred)

# Confusion matrix
cm = confusion_matrix(y_test, y_pred)

confusion_data = {
    "tn": int(cm[0][0]),
    "fp": int(cm[0][1]),
    "fn": int(cm[1][0]),
    "tp": int(cm[1][1])
}

# ROC Curve
y_probs = model.predict_proba(X_test)[:, 1]

fpr, tpr, _ = roc_curve(y_test, y_probs)

roc_data = []

for i in range(len(fpr)):
    roc_data.append({
        "fpr": float(fpr[i]),
        "tpr": float(tpr[i])
    })

# Feature importance
importance_data = []

for feature, importance in zip(features, model.feature_importances_):
    importance_data.append({
        "feature": feature,
        "importance": float(importance)
    })

# Dataset summary
summary = {
    "rows": int(df.shape[0]),
    "columns": int(df.shape[1]),
    "null_values": int(df.isnull().sum().sum())
}

def log(message):
    return f"{datetime.now().strftime('%H:%M:%S')} - {message}"


# Final output
result = {
    "metrics": {
        "accuracy": accuracy,
        "precision": precision,
        "recall": recall,
        "f1_score": f1
    },
    "graph_data": {
        "confusion_matrix": confusion_data,
        "roc_curve": roc_data,
        "feature_importance": importance_data
    },
    "summary": summary,

    "logs": [
    log("Parsing dataset"),
    log("Handling missing values"),
    log("Encoding categorical columns"),
    log("Training Random Forest model"),
    log("Generating metrics"),
    log("Training completed")
]
}

print(json.dumps(result))