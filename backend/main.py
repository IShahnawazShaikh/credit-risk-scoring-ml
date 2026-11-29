
import logging
import time
import uuid
import pandas as pd

from fastapi import FastAPI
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


app = FastAPI(title="Credit Risk Scoring API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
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

        logger.info(
            "[%s] Request converted to dictionary: %s",
            request_id, input_data
        )


        # The scaler expects the feature order saved during training.
        input_df = pd.DataFrame(
            [input_data],
            columns=feature_columns
        )

        logger.info(
            "[%s] DataFrame created | Shape: %s",
            request_id, input_df.shape
        )

        logger.info(
            "[%s] Complete Input DataFrame:\n%s",
            request_id,
            input_df.T.to_string(header=False)
        )


        scaled_data = scaler.transform(input_df)

        logger.info(
            "[%s] Feature scaling completed | Shape: %s",
            request_id, scaled_data.shape
        )

        scaled_df = pd.DataFrame(
            scaled_data,
            columns=feature_columns
        )

        logger.info(
            "[%s] Complete Scaled DataFrame:\n%s",
            request_id,
            scaled_df.T.to_string(header=False)
        )


        probabilities = model.predict_proba(scaled_data)

        logger.info(
            "[%s] Model classes: %s",
            request_id, model.classes_
        )

        logger.info(
            "[%s] Class probabilities: %s",
            request_id, probabilities
        )

        logger.info(
            "[%s] Probability shape: %s",
            request_id, probabilities.shape
        )

        logger.info(
            "[%s] Total customers: %s",
            request_id, probabilities.shape[0]
        )

        logger.info(
            "[%s] Total classes: %s",
            request_id, probabilities.shape[1]
        )


        default_probability = float(
            probabilities[0][DEFAULT_CLASS_INDEX]
        )

        logger.info(
            "[%s] Default class index: %s",
            request_id, DEFAULT_CLASS_INDEX
        )

        logger.info(
            "[%s] Default probability: %.4f",
            request_id, default_probability
        )


        threshold = 0.5

        prediction = int(default_probability >= threshold)

        logger.info(
            "[%s] Threshold: %s | Prediction: %s",
            request_id, threshold, prediction
        )


        response = {
            "default_probability": round(default_probability, 4),
            "prediction": prediction,
            "threshold": threshold,
            "result": "Default" if prediction == 1 else "No Default"
        }

        logger.info(
            "[%s] Prediction response: %s",
            request_id, response
        )


        execution_time = (
            time.perf_counter() - start_time
        ) * 1000

        logger.info(
            "[%s] Prediction completed | Duration: %.2f ms",
            request_id, execution_time
        )

        return response


    except Exception:

        logger.exception(
            "[%s] Prediction failed",
            request_id
        )

        raise
