import joblib
import pandas as pd
from pathlib import Path

ML_DIR = Path(__file__).resolve().parent

# Load the saved regression model and feature names
model_data = joblib.load(
    ML_DIR / "insurance_linear_model.joblib"
)

model = model_data["model"]
feature_columns = model_data["feature_columns"]

# Load the fitted preprocessing object
preprocessor = joblib.load(
    ML_DIR / "insurance_preprocessor.joblib"
)


def predict_insurance(data):

    # Convert raw input into a DataFrame
    raw_data = pd.DataFrame([data])

    # Apply the same fitted preprocessing as Colab
    transformed = preprocessor.transform(raw_data)

    # Restore the transformed feature names
    transformed_columns = (
        preprocessor.get_feature_names_out()
    )

    X = pd.DataFrame(
        transformed,
        columns=transformed_columns
    )

    # Add the same interaction features used in training
    X["age_smoker"] = X["age"] * X["smoker"]
    X["bmi_smoker"] = X["bmi"] * X["smoker"]

    # Ensure exactly the training feature order
    X = X[feature_columns]

    # Generate prediction
    prediction = model.predict(X)

    return float(prediction[0])
