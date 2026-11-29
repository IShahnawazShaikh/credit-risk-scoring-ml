from mangum import Mangum
from backend.main import app

# Adapt Lambda events to the existing FastAPI application.
handler = Mangum(app)