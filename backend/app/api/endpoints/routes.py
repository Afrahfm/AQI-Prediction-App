from fastapi import APIRouter, Depends
from pydantic import BaseModel
from ...services.aqi_service import AQIService

router = APIRouter()
aqi_service = AQIService()

class LocationPoint(BaseModel):
    name: str
    lat: float
    lng: float

class RouteRequest(BaseModel):
    source: LocationPoint
    destination: LocationPoint
    vehicle_type: str = "car"
    health_profile: str = "normal"

@router.post("/exposure")
async def calculate_exposure(request: RouteRequest):
    return aqi_service.sarvam.optimize_route(request.source.dict(), request.destination.dict())

@router.post("/alternatives")
async def get_alternatives(request: RouteRequest):
    return aqi_service.sarvam.optimize_route(request.source.dict(), request.destination.dict())
