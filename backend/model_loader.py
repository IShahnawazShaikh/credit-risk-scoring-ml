
import joblib
from pathlib import Path

# Identify the project root directory
BASE_DIR = Path(__file__).resolve().parent.parent

# Identify the models directory
MODEL_DIR = BASE_DIR / "models"

# Load trained ML artifacts once during module initialization
model = joblib.load(MODEL_DIR / "logistic_regression.pkl")
scaler = joblib.load(MODEL_DIR / "scaler.pkl")
feature_columns = joblib.load(MODEL_DIR / "feature_columns.pkl")

# Identify the index position of the Default class (label 1).
#
# model.classes_ = [0, 1]
# list(model.classes_).index(1) = 1
#
# Calculate this once during initialization instead of
# repeating the lookup for every prediction request.

DEFAULT_CLASS_INDEX = list(model.classes_).index(1)
