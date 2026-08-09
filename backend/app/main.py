from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .core.database import engine, SessionLocal
from .core.security import get_password_hash
from .models import user_models
from .api.endpoints import auth, aqi, routes, users, alerts, translation, admin, feedback, ai

# Create DB tables
user_models.Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AQI Prediction System API",
    description="Backend API for the AI-Based Environmental Pollution Forecasting System",
    version="1.0.0"
)




# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["Auth"])
app.include_router(users.router, prefix="/api/users", tags=["Users"])
app.include_router(aqi.router, prefix="/api/aqi", tags=["AQI"])
app.include_router(routes.router, prefix="/api/routes", tags=["Routes"])
app.include_router(alerts.router, prefix="/api/alerts", tags=["Alerts"])
app.include_router(translation.router, prefix="/api/translate", tags=["Translation"])
app.include_router(admin.router, prefix="/api/admin", tags=["Admin"])
app.include_router(feedback.router, prefix="/api/feedback", tags=["Feedback"])
app.include_router(ai.router, prefix="/api/ai", tags=["AI"])

@app.get("/")
def read_root():
    return {"message": "Welcome to the AQI Forecasting System API"}
