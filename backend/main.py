
import logging
import os
import time
import uuid

import pandas as pd

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.schemas import PredictionRequest
from backend.model_loader import (
    model,
    scaler,
    feature_columns,
    DEFAULT_CLASS_INDEX
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s"
)

logger = logging.getLogger(__name__)
logger.setLevel(logging.INFO)

CLASSIFICATION_THRESHOLD = 0.5

# Allow frontend origins to be configured for each environment.
allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "ALLOWED_ORIGINS",
        "http://localhost:5173"
    ).split(",")
    if origin.strip()
]

app = FastAPI(title="Credit Risk Scoring API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)


@app.get("/health")
def health_check():

    logger.info("Health check requested")

    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "scaler_loaded": scaler is not None,
        "total_features": len(feature_columns)
    }


@app.post("/predict")
def predict(request: PredictionRequest):

    request_id = str(uuid.uuid4())
    start_time = time.perf_counter()

    logger.info("[%s] Prediction request received", request_id)

    try:
        input_data = request.model_dump()

        # Preserve the feature order used during model training.
        input_df = pd.DataFrame(
            [input_data],
            columns=feature_columns
        )

        logger.info(
            "[%s] Input DataFrame created | Shape: %s",
            request_id, input_df.shape
        )

        scaled_data = scaler.transform(input_df)

        logger.info(
            "[%s] Feature scaling completed | Shape: %s",
            request_id, scaled_data.shape
        )

        probabilities = model.predict_proba(scaled_data)

        default_probability = float(
            probabilities[0][DEFAULT_CLASS_INDEX]
        )

        prediction = int(
            default_probability >= CLASSIFICATION_THRESHOLD
        )

        response = {
            "default_probability": round(default_probability, 4),
            "prediction": prediction,
            "threshold": CLASSIFICATION_THRESHOLD,
            "result": "Default" if prediction == 1 else "No Default"
        }

        execution_time = (
            time.perf_counter() - start_time
        ) * 1000

        logger.info(
            "[%s] Prediction completed | Duration: %.2f ms",
            request_id, execution_time
        )

        return response

    except Exception:
        logger.error("[%s] Prediction failed", request_id)
        raise
