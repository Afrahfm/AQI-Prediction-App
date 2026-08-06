from fastapi import APIRouter, Depends
from pydantic import BaseModel
from ...services.aqi_service import AQIService
from ..dependencies import get_current_user
from ...core.mongodb import get_mongodb
from ...models import user_models
import datetime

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
async def calculate_exposure(
    request: RouteRequest,
    current_user: user_models.User = Depends(get_current_user)
):
    data = await aqi_service.optimize_route_with_ml(request.source.dict(), request.destination.dict(), request.vehicle_type)
    
    # Store route history in MongoDB
    db = get_mongodb()
    db.route_history.insert_one({
        "user_id": current_user.id,
        "type": "exposure",
        "request": request.dict(),
        "timestamp": datetime.datetime.utcnow(),
        "route_data": data
    })
    
    return data

@router.post("/alternatives")
async def get_alternatives(
    request: RouteRequest,
    current_user: user_models.User = Depends(get_current_user)
):
    data = await aqi_service.optimize_route_with_ml(request.source.dict(), request.destination.dict(), request.vehicle_type)
    
    # Store route history in MongoDB
    db = get_mongodb()
    db.route_history.insert_one({
        "user_id": current_user.id,
        "type": "alternatives",
        "request": request.dict(),
        "timestamp": datetime.datetime.utcnow(),
        "route_data": data
    })
    
    return data
