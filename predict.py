"""
Stroke Risk Prediction - Interactive Version
Predicts stroke risk with user input
"""

import argparse
import json
from pathlib import Path
from datetime import datetime

import joblib
import pandas as pd


def get_user_input():
    """Get patient data interactively from user"""
    print("\n" + "=" * 60)
    print("🏥 STROKE RISK ASSESSMENT - Patient Data Entry")
    print("=" * 60 + "\n")

    patient_data = {}

    # Age
    while True:
        try:
            age = float(input("Enter age (0-120): "))
            if 0 <= age <= 120:
                patient_data["age"] = age
                break
            print("❌ Age must be between 0 and 120")
        except ValueError:
            print("❌ Please enter a valid number")

    # Gender
    while True:
        gender = input("Enter gender (Male/Female): ").strip()
        if gender in ["Male", "Female"]:
            patient_data["gender"] = gender
            break
        print("❌ Please enter 'Male' or 'Female'")

    # Hypertension
    while True:
        hyper = input("Does patient have hypertension? (yes/no): ").strip().lower()
        if hyper in ["yes", "no"]:
            patient_data["hypertension"] = 1 if hyper == "yes" else 0
            break
        print("❌ Please enter 'yes' or 'no'")

    # Heart Disease
    while True:
        heart = input("Does patient have heart disease? (yes/no): ").strip().lower()
        if heart in ["yes", "no"]:
            patient_data["heart_disease"] = 1 if heart == "yes" else 0
            break
        print("❌ Please enter 'yes' or 'no'")

    # Ever Married
    while True:
        married = input("Is patient ever married? (yes/no): ").strip().lower()
        if married in ["yes", "no"]:
            patient_data["ever_married"] = "Yes" if married == "yes" else "No"
            break
        print("❌ Please enter 'yes' or 'no'")

    # Work Type
    print("\nWork Type Options:")
    print("  1. Private")
    print("  2. Self-employed")
    print("  3. Government Job")
    print("  4. Children")
    print("  5. Never Worked")

    while True:
        try:
            work = int(input("Select work type (1-5): "))
            work_types = {
                1: "Private",
                2: "Self-employed",
                3: "Govt_job",
                4: "children",
                5: "Never_worked",
            }
            if work in work_types:
                patient_data["work_type"] = work_types[work]
                break
            print("❌ Please select a number between 1 and 5")
        except ValueError:
            print("❌ Please enter a valid number")

    # Residence Type
    while True:
        residence = input("Residence type (Urban/Rural): ").strip()
        if residence in ["Urban", "Rural"]:
            patient_data["Residence_type"] = residence
            break
        print("❌ Please enter 'Urban' or 'Rural'")

    # Average Glucose Level
    while True:
        try:
            glucose = float(input("Enter average glucose level (mg/dL, 50-300): "))
            if 50 <= glucose <= 300:
                patient_data["avg_glucose_level"] = glucose
                break
            print("❌ Glucose level should be between 50 and 300")
        except ValueError:
            print("❌ Please enter a valid number")

    # BMI
    while True:
        try:
            bmi = float(input("Enter BMI (10-60): "))
            if 10 <= bmi <= 60:
                patient_data["bmi"] = bmi
                break
            print("❌ BMI should be between 10 and 60")
        except ValueError:
            print("❌ Please enter a valid number")

    # Smoking Status
    print("\nSmoking Status Options:")
    print("  1. Never smoked")
    print("  2. Formerly smoked")
    print("  3. Currently smokes")
    print("  4. Unknown")

    while True:
        try:
            smoke = int(input("Select smoking status (1-4): "))
            smoke_status = {
                1: "never smoked",
                2: "formerly smoked",
                3: "smokes",
                4: "Unknown",
            }
            if smoke in smoke_status:
                patient_data["smoking_status"] = smoke_status[smoke]
                break
            print("❌ Please select a number between 1 and 4")
        except ValueError:
            print("❌ Please enter a valid number")

    print("\n✅ Patient data collected successfully!\n")
    return patient_data


def load_json_record(path):
    """Load patient data from JSON file"""
    raw = Path(path).read_text()
    data = json.loads(raw)
    if not isinstance(data, dict):
        raise ValueError("JSON input must be a single object with feature keys")
    return data


def get_risk_level(probability):
    """Categorize risk based on probability"""
    if probability < 0.15:
        return "LOW"
    if probability < 0.40:
        return "MODERATE"
    return "HIGH"


def get_recommendations(record, probability):
    """Generate personalized health recommendations"""
    recommendations = []

    # Age-based
    age = record.get("age", 0)
    if age >= 60:
        recommendations.append(
            "⚠️  Age Factor: Schedule regular health check-ups every 6 months"
        )

    # Hypertension
    if record.get("hypertension", 0) == 1:
        recommendations.append(
            "⚠️  Hypertension: Ensure blood pressure medication is taken as prescribed"
        )

    # Heart disease
    if record.get("heart_disease", 0) == 1:
        recommendations.append(
            "⚠️  Heart Disease: Consult with a cardiologist for comprehensive care"
        )

    # High glucose
    glucose = record.get("avg_glucose_level", 0)
    if glucose > 125:
        recommendations.append(
            f"⚠️  High Glucose ({glucose:.1f}): Monitor blood sugar and follow diabetic diet"
        )

    # High BMI
    bmi = record.get("bmi", 0)
    if bmi > 30:
        recommendations.append(
            f"⚠️  High BMI ({bmi:.1f}): Consider weight management program"
        )

    # Smoking
    smoking = record.get("smoking_status", "")
    if smoking == "smokes":
        recommendations.append(
            "⚠️  Smoking: Seek smoking cessation program immediately"
        )

    # General recommendations for moderate/high risk
    if probability >= 0.15:
        recommendations.append(
            "💡 Lifestyle: Adopt Mediterranean diet and aim for 150 min exercise/week"
        )

    return recommendations


def format_output(record, pred, proba, detailed=False):
    """Format prediction results"""
    risk_level = get_risk_level(proba) if proba is not None else "UNKNOWN"

    output = {
        "timestamp": datetime.now().isoformat(),
        "prediction": int(pred),
        "probability": round(proba, 4) if proba is not None else None,
        "risk_level": risk_level,
    }

    if detailed:
        output["patient_data"] = record
        output["recommendations"] = get_recommendations(record, proba or 0)

    return output


def print_results(output, detailed=False):
    """Print results in human-readable format"""
    print("\n" + "=" * 60)
    print("🏥 STROKE RISK ASSESSMENT RESULTS")
    print("=" * 60)

    # Risk indicator
    risk_level = output["risk_level"]
    risk_emoji = {
        "LOW": "✅",
        "MODERATE": "⚠️",
        "HIGH": "🔴",
    }.get(risk_level, "❓")

    print(f"\n{risk_emoji} Risk Level: {risk_level}")

    # Fixed probability display
    if output["probability"] is not None:
        print(f"📊 Stroke Probability: {output['probability']:.1%}")

    label = "Stroke Risk" if output["prediction"] == 1 else "No Immediate Risk"
    print(f"🎯 Binary Prediction: {label}")

    if detailed and "recommendations" in output:
        print("\n" + "-" * 60)
        print("📋 PERSONALIZED RECOMMENDATIONS")
        print("-" * 60)

        if output["recommendations"]:
            for rec in output["recommendations"]:
                print(f"\n{rec}")
        else:
            print("\n✅ No specific risk factors identified. Maintain healthy lifestyle.")

    print("\n" + "=" * 60)
    print("⚕️  Disclaimer: This is a screening tool only.")
    print("   Please consult a healthcare provider for proper diagnosis.")
    print("=" * 60 + "\n")


def main():
    parser = argparse.ArgumentParser(
        description="Predict stroke risk for one patient record",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  # Interactive mode (default)
  python predict.py

  # From JSON file
  python predict.py --input patient.json

  # Interactive with detailed output
  python predict.py --detailed

  # From JSON with recommendations and save results
  python predict.py --input patient.json --detailed --output results.json
        """,
    )

    parser.add_argument(
        "--model",
        default="stroke_model.pkl",
        help="Path to trained model file (default: stroke_model.pkl)",
    )
    parser.add_argument(
        "--input",
        default=None,
        help="Optional: Path to JSON file with patient record (if not provided, interactive mode)",
    )
    parser.add_argument(
        "--output",
        default=None,
        help="Optional: Save results to JSON file",
    )
    parser.add_argument(
        "--detailed",
        action="store_true",
        help="Show detailed results with recommendations",
    )
    parser.add_argument(
        "--json-only",
        action="store_true",
        help="Output only JSON (for API integration)",
    )

    args = parser.parse_args()

    # Load model
    model_path = Path(args.model)
    if not model_path.exists():
        raise FileNotFoundError(f"Model not found: {model_path}")

    model = joblib.load(model_path)

    # Get patient record (interactive or from file)
    if args.input:
        record = load_json_record(args.input)
    else:
        record = get_user_input()

    # Convert to DataFrame
    df = pd.DataFrame([record])

    # Make prediction
    pred = model.predict(df)[0]
    proba = None
    if hasattr(model, "predict_proba"):
        proba = float(model.predict_proba(df)[0][1])

    # Format output
    output = format_output(record, pred, proba, detailed=args.detailed)

    # Print results
    if args.json_only:
        print(json.dumps(output, indent=2))
    else:
        print_results(output, detailed=args.detailed)

    # Save to file if requested
    if args.output:
        output_path = Path(args.output)
        output_path.write_text(json.dumps(output, indent=2))
        if not args.json_only:
            print(f"💾 Results saved to: {output_path}")


if __name__ == "__main__":
    main()
