from pathlib import Path

import joblib
import pandas as pd
from flask import Flask, jsonify, request
from flask_cors import CORS


app = Flask(__name__)
CORS(app)
MODEL_PATH = Path("stroke_model.pkl")
MODEL = joblib.load(MODEL_PATH) if MODEL_PATH.exists() else None

LOW_THRESHOLD = 0.15
HIGH_THRESHOLD = 0.40


REQUIRED_FIELDS = {
    "gender": str,
    "age": float,
    "hypertension": int,
    "heart_disease": int,
    "ever_married": str,
    "work_type": str,
    "Residence_type": str,
    "avg_glucose_level": float,
    "bmi": float,
    "smoking_status": str,
}


def get_risk_level(probability):
    if probability < LOW_THRESHOLD:
        return "LOW"
    if probability < HIGH_THRESHOLD:
        return "MODERATE"
    return "HIGH"


def get_recommendations(record, probability):
    recommendations = []

    if record["age"] >= 60:
        recommendations.append("Age above 60: schedule regular check-ups.")
    if record["hypertension"] == 1:
        recommendations.append("Manage blood pressure with clinician guidance.")
    if record["heart_disease"] == 1:
        recommendations.append("Heart disease present: discuss stroke prevention plan.")
    if record["avg_glucose_level"] > 125:
        recommendations.append("Elevated glucose: monitor sugar and review diet.")
    if record["bmi"] > 30:
        recommendations.append("High BMI: consider structured weight management.")
    if record["smoking_status"] == "smokes":
        recommendations.append("Smoking increases risk: consider cessation support.")
    if probability >= LOW_THRESHOLD:
        recommendations.append("Aim for 150+ minutes of weekly physical activity.")

    return recommendations


def parse_record(raw_data):
    record = {}
    for field, cast_type in REQUIRED_FIELDS.items():
        value = raw_data.get(field, "")
        if value is None:
            value = ""
        value = str(value).strip()
        if value == "":
            raise ValueError(f"Missing field: {field}")
        record[field] = cast_type(value)

    if not (0 <= record["age"] < 100):
        raise ValueError("Age must be between 0 and below 100.")
    if not (10 <= record["bmi"] <= 60):
        raise ValueError("BMI must be between 10 and 60.")
    if record["avg_glucose_level"] <= 0:
        raise ValueError("Glucose level must be positive.")

    return record


def build_prediction(record):
    if MODEL is None:
        raise FileNotFoundError("stroke_model.pkl not found. Train the model first.")

    df = pd.DataFrame([record])
    prediction = int(MODEL.predict(df)[0])
    probability = float(MODEL.predict_proba(df)[0][1]) if hasattr(MODEL, "predict_proba") else None
    risk_level = get_risk_level(probability) if probability is not None else "UNKNOWN"
    recommendations = get_recommendations(record, probability or 0)

    return {
        "prediction": prediction,
        "probability": probability,
        "risk_level": risk_level,
        "recommendations": recommendations,
    }


@app.get("/health")
def health():
    return jsonify({"status": "ok", "model_loaded": MODEL is not None})


@app.post("/predict")
def predict():
    try:
        payload = request.get_json(silent=True) or {}
        record = parse_record(payload)
        output = build_prediction(record)
        return jsonify(output)
    except Exception as exc:
        return jsonify({"error": str(exc)}), 400


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
