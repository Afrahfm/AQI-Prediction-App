from fastapi import APIRouter, Depends
from ...services.aqi_service import AQIService
from ..dependencies import get_current_user
from ...core.mongodb import get_mongodb
from ...models import user_models
import datetime

router = APIRouter()
aqi_service = AQIService()

@router.get("/public/current")
async def get_public_current_aqi(lat: float, lng: float):
    data = await aqi_service.get_complete_aqi_data(lat, lng)
    return data

@router.get("/current")
async def get_current_aqi(
    lat: float, 
    lng: float,
    current_user: user_models.User = Depends(get_current_user)
):
    data = await aqi_service.get_complete_aqi_data(lat, lng)
    
    # Store prediction in MongoDB
    db = get_mongodb()
    db.aqi_predictions.insert_one({
        "user_id": current_user.id,
        "lat": lat,
        "lng": lng,
        "type": "current",
        "timestamp": datetime.datetime.utcnow(),
        "aqi_data": data
    })
    
    return data

@router.get("/forecast")
async def get_aqi_forecast(
    lat: float, 
    lng: float, 
    hours: int = 24,
    current_user: user_models.User = Depends(get_current_user)
):
    data = aqi_service.sarvam.get_forecast({"lat": lat, "lng": lng}, hours=hours)
    
    # Store prediction in MongoDB
    db = get_mongodb()
    db.aqi_predictions.insert_one({
        "user_id": current_user.id,
        "lat": lat,
        "lng": lng,
        "type": "forecast",
        "hours": hours,
        "timestamp": datetime.datetime.utcnow(),
        "forecast_data": data
    })
    
    return data
