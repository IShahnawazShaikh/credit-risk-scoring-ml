
from fastapi.testclient import TestClient
from backend.main import app


client = TestClient(app)


def test_health_check():

    response = client.get("/health")

    assert response.status_code == 200

    response_data = response.json()

    assert response_data["status"] == "healthy"
    assert response_data["model_loaded"] is True
    assert response_data["scaler_loaded"] is True
    assert response_data["total_features"] == 23
