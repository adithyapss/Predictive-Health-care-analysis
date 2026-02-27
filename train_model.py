import argparse
import json
from pathlib import Path

import joblib
import pandas as pd
from imblearn.over_sampling import SMOTE
from imblearn.pipeline import Pipeline as ImbPipeline
from sklearn.compose import ColumnTransformer
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report, roc_auc_score
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import OneHotEncoder, StandardScaler


DEFAULT_TARGET_CANDIDATES = ["stroke", "target", "label", "outcome", "y"]


def infer_target_column(columns):
    lower_map = {col.lower(): col for col in columns}
    for candidate in DEFAULT_TARGET_CANDIDATES:
        if candidate in lower_map:
            return lower_map[candidate]
    return None


def build_preprocessor(feature_df):
    numeric_cols = feature_df.select_dtypes(include=["number"]).columns
    categorical_cols = feature_df.columns.difference(numeric_cols)

    numeric_pipeline = ImbPipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="median")),
            ("scaler", StandardScaler()),
        ]
    )

    categorical_pipeline = ImbPipeline(
        steps=[
            ("imputer", SimpleImputer(strategy="most_frequent")),
            ("encoder", OneHotEncoder(handle_unknown="ignore")),
        ]
    )

    return ColumnTransformer(
        transformers=[
            ("num", numeric_pipeline, numeric_cols),
            ("cat", categorical_pipeline, categorical_cols),
        ]
    )


def train(df, target_col, test_size, random_state):
    X = df.drop(columns=[target_col])
    if "id" in X.columns:
        X = X.drop(columns=["id"])

    y = df[target_col]

    X_train, X_test, y_train, y_test = train_test_split(
        X,
        y,
        test_size=test_size,
        random_state=random_state,
        stratify=y,
    )

    preprocessor = build_preprocessor(X)

    pipeline = ImbPipeline(
        steps=[
            ("preprocess", preprocessor),
            ("smote", SMOTE(random_state=random_state)),
            ("model", LogisticRegression(max_iter=1000, class_weight="balanced")),
        ]
    )

    pipeline.fit(X_train, y_train)

    preds = pipeline.predict(X_test)
    probs = pipeline.predict_proba(X_test)[:, 1]

    acc = accuracy_score(y_test, preds)
    roc = roc_auc_score(y_test, probs)
    report = classification_report(y_test, preds, output_dict=True)

    metrics = {
        "accuracy": acc,
        "roc_auc": roc,
        "classification_report": report,
    }

    return pipeline, metrics


def main():
    parser = argparse.ArgumentParser(description="Train Stroke Prediction Model")
    parser.add_argument("--target", default=None, help="Target column name")
    parser.add_argument("--test-size", type=float, default=0.2)
    parser.add_argument("--random-state", type=int, default=42)
    parser.add_argument("--model-out", default="stroke_model.pkl")
    parser.add_argument("--metrics-out", default="metrics.json")

    args = parser.parse_args()

    data_path = Path("health.csv")
    if not data_path.exists():
        raise FileNotFoundError("health.csv not found in project folder.")

    df = pd.read_csv(data_path, na_values=["N/A", "NA", ""])

    target_col = args.target or infer_target_column(df.columns)
    if target_col is None:
        raise ValueError(
            "Target column not provided and could not be inferred. "
            "Use --target with the column name."
        )

    print(f"Training model with target: {target_col}")
    print("Dataset used: health.csv")
    print(f"Total rows: {len(df)}")

    pipeline, metrics = train(
        df,
        target_col=target_col,
        test_size=args.test_size,
        random_state=args.random_state,
    )

    joblib.dump(pipeline, args.model_out)
    Path(args.metrics_out).write_text(json.dumps(metrics, indent=2, default=float))

    print("Model saved to:", args.model_out)
    print("Metrics saved to:", args.metrics_out)
    print("Accuracy:", metrics["accuracy"])
    print("ROC-AUC:", metrics["roc_auc"])


if __name__ == "__main__":
    main()
