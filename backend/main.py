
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


# Initialize FastAPI application
app = FastAPI(title="Credit Risk Scoring API")

# Allow the local React application to access the API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)


# ============================================================
# HEALTH CHECK API
# ============================================================

@app.get("/health")
def health_check():

    logger.info("Health check requested")

    # Verify that the required ML artifacts are loaded into memory.
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "scaler_loaded": scaler is not None,
        "total_features": len(feature_columns)
    }


# ============================================================
# CREDIT RISK PREDICTION API
# ============================================================

@app.post("/predict")
def predict(request: PredictionRequest):

    # Generate a unique request ID to track all logs associated
    # with an individual prediction request.
    request_id = str(uuid.uuid4())

    # Record start time to calculate inference latency.
    start_time = time.perf_counter()

    logger.info("[%s] Prediction request received", request_id)

    try:

        # ----------------------------------------------------
        # STEP 1: Convert Pydantic request into a dictionary
        # ----------------------------------------------------

        # FastAPI validates the incoming JSON using PredictionRequest
        # before executing this function.
        #
        # model_dump() converts the validated Pydantic object
        # into a native Python dictionary.

        input_data = request.model_dump()

        logger.info(
            "[%s] Request converted to dictionary: %s",
            request_id, input_data
        )


        # ----------------------------------------------------
        # STEP 2: Convert dictionary into a Pandas DataFrame
        # ----------------------------------------------------

        # [input_data] represents a list containing one customer.
        #
        # feature_columns ensures that the input features follow
        # the exact same order used during model training.
        #
        # Expected DataFrame shape: (1, 23)
        # 1 row = 1 customer
        # 23 columns = 23 input features

        input_df = pd.DataFrame(
            [input_data],
            columns=feature_columns
        )

        logger.info(
            "[%s] DataFrame created | Shape: %s",
            request_id, input_df.shape
        )

        # Transpose the DataFrame for readable vertical logging.
        # .T converts rows into columns and columns into rows.
        # to_string() converts the DataFrame into a readable string.

        logger.info(
            "[%s] Complete Input DataFrame:\n%s",
            request_id,
            input_df.T.to_string(header=False)
        )


        # ----------------------------------------------------
        # STEP 3: Apply feature scaling
        # ----------------------------------------------------

        # Use the previously trained StandardScaler.
        #
        # transform() applies the mean and standard deviation
        # learned from the training dataset.
        #
        # Never use fit() or fit_transform() during inference,
        # because that would recalculate the scaling parameters.
        #
        # Output: NumPy array with shape (1, 23).

        scaled_data = scaler.transform(input_df)

        logger.info(
            "[%s] Feature scaling completed | Shape: %s",
            request_id, scaled_data.shape
        )

        # Convert the scaled NumPy array into a DataFrame
        # only for readable logging with feature names.
        #
        # This DataFrame is not used for model prediction.

        scaled_df = pd.DataFrame(
            scaled_data,
            columns=feature_columns
        )

        logger.info(
            "[%s] Complete Scaled DataFrame:\n%s",
            request_id,
            scaled_df.T.to_string(header=False)
        )


        # ----------------------------------------------------
        # STEP 4: Calculate class probabilities
        # ----------------------------------------------------

        # predict_proba() performs ML inference and returns
        # the estimated probability of each class.
        #
        # Our model classes: [0, 1]
        #
        # Class 0 = No Default
        # Class 1 = Default
        #
        # Example output:
        # [[0.7974, 0.2026]]
        #
        # 0.7974 = 79.74% probability of No Default
        # 0.2026 = 20.26% probability of Default
        #
        # Output shape: (number_of_customers, number_of_classes)
        #
        # For our single customer request: (1, 2)
        # One customer with two class probabilities,
        # NOT two different customers.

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


        # ----------------------------------------------------
        # STEP 5: Extract the Default class probability
        # ----------------------------------------------------

        # DEFAULT_CLASS_INDEX is calculated once during model
        # initialization in model_loader.py using:
        #
        # list(model.classes_).index(1)
        #
        # For our model, DEFAULT_CLASS_INDEX = 1.
        #
        # The class index remains constant regardless of the
        # probability values returned for different customers.
        #
        # Example 1:
        # [[0.7974, 0.2026]] -> Default probability = 0.2026
        #
        # Example 2:
        # [[0.2026, 0.7974]] -> Default probability = 0.7974
        #
        # In both examples, the Default class index remains 1.
        #
        # probabilities[0] selects the first customer.
        # [DEFAULT_CLASS_INDEX] selects the Default probability.
        #
        # float() converts the NumPy value into a native
        # Python float for JSON serialization.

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


        # ----------------------------------------------------
        # STEP 6: Apply classification threshold
        # ----------------------------------------------------

        # The threshold converts a continuous probability
        # into a binary classification.
        #
        # Default probability >= 0.5 -> Class 1 (Default)
        # Default probability <  0.5 -> Class 0 (No Default)
        #
        # Example:
        # 0.2026 >= 0.5 -> False -> int(False) -> 0
        # 0.7974 >= 0.5 -> True  -> int(True)  -> 1
        #
        # Changing the threshold changes the classification,
        # but does not change the model's estimated probability.
        #
        # Currently using the baseline threshold of 0.5.
        # We will optimize this using validation data later.

        threshold = 0.5

        prediction = int(default_probability >= threshold)

        logger.info(
            "[%s] Threshold: %s | Prediction: %s",
            request_id, threshold, prediction
        )


        # ----------------------------------------------------
        # STEP 7: Prepare the final API response
        # ----------------------------------------------------

        # round() limits the displayed probability to four
        # decimal places.
        #
        # Classification is performed before rounding to avoid
        # changing the decision due to rounding.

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


        # ----------------------------------------------------
        # STEP 8: Calculate execution time
        # ----------------------------------------------------

        # perf_counter() returns time in seconds.
        # Multiplying by 1000 converts seconds to milliseconds.
        #
        # This measures processing time inside the endpoint,
        # not the complete client-to-server request latency.
        #
        # Later, this metric can be used for CloudWatch
        # and Grafana performance monitoring.

        execution_time = (
            time.perf_counter() - start_time
        ) * 1000

        logger.info(
            "[%s] Prediction completed | Duration: %.2f ms",
            request_id, execution_time
        )

        return response


    except Exception:

        # logger.exception() logs the error message along
        # with the complete exception stack trace.
        #
        # The request ID helps identify the failed request.

        logger.exception(
            "[%s] Prediction failed",
            request_id
        )

        # Re-raise the exception so FastAPI can handle it.
        raise
