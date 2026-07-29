from fastapi import APIRouter, Depends
from ...services.aqi_service import AQIService

router = APIRouter()
aqi_service = AQIService()

@router.get("/current")
async def get_current_aqi(lat: float, lng: float):
    return await aqi_service.get_complete_aqi_data(lat, lng)

@router.get("/forecast")
async def get_aqi_forecast(lat: float, lng: float, hours: int = 24):
    return aqi_service.sarvam.get_forecast({"lat": lat, "lng": lng}, hours=hours)
