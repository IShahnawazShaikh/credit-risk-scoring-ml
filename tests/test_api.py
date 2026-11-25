
from fastapi.testclient import TestClient
from backend.main import app


# Create a test client using the FastAPI application.
# No running Uvicorn server is required.
client = TestClient(app)


def test_health_check():

    # Step 1: Execute the GET request
    response = client.get("/health")

    # Step 2: Verify HTTP status code
    assert response.status_code == 200

    # Step 3: Convert JSON response into a Python dictionary
    response_data = response.json()

    # Step 4: Verify individual response attributes
    assert response_data["status"] == "healthy"
    assert response_data["model_loaded"] is True
    assert response_data["scaler_loaded"] is True
    assert response_data["total_features"] == 23
