
import joblib
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_DIR = BASE_DIR / "models"

model = joblib.load(MODEL_DIR / "logistic_regression.pkl")
scaler = joblib.load(MODEL_DIR / "scaler.pkl")
feature_columns = joblib.load(MODEL_DIR / "feature_columns.pkl")

# predict_proba returns columns in model.classes_ order.
DEFAULT_CLASS_INDEX = list(model.classes_).index(1)
