import joblib
import pandas as pd
from pathlib import Path

ML_DIR = Path(__file__).resolve().parent

model_data = joblib.load(
    ML_DIR / "insurance_linear_model.joblib"
)

model = model_data["model"]
feature_columns = model_data["feature_columns"]

preprocessor = joblib.load(
    ML_DIR / "insurance_preprocessor.joblib"
)

def predict_insurance(data):

    raw_data = pd.DataFrame([data])

    transformed = preprocessor.transform(raw_data)

    X = pd.DataFrame(
        transformed,
        columns=preprocessor.get_feature_names_out()
    )

    # Feature engineering
    X["age_smoker"] = X["age"] * X["smoker"]
    X["bmi_smoker"] = X["bmi"] * X["smoker"]

    # Match training feature columns
    X = X[feature_columns]

    prediction = model.predict(X)

    return float(prediction[0])
