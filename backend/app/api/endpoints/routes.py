from fastapi import APIRouter, Depends
from pydantic import BaseModel
from ...services.aqi_service import AQIService
from ..dependencies import get_current_user
from ...core.mongodb import get_mongodb
from ...core.database import get_db
from sqlalchemy.orm import Session
from ...models import user_models
from ...models import schemas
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
    current_user: user_models.User = Depends(get_current_user),
    db_session: Session = Depends(get_db)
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
    
    # Store in SQL RouteHistory
    history_entry = user_models.RouteHistory(
        user_id=current_user.id,
        source_name=request.source.name,
        source_lat=str(request.source.lat),
        source_lng=str(request.source.lng),
        dest_name=request.destination.name,
        dest_lat=str(request.destination.lat),
        dest_lng=str(request.destination.lng),
        mode_of_transport=request.vehicle_type,
        health_profile=request.health_profile,
        type="exposure"
    )
    db_session.add(history_entry)
    db_session.commit()
    
    return data

@router.post("/alternatives")
async def get_alternatives(
    request: RouteRequest,
    current_user: user_models.User = Depends(get_current_user),
    db_session: Session = Depends(get_db)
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
    
    # Store in SQL RouteHistory
    history_entry = user_models.RouteHistory(
        user_id=current_user.id,
        source_name=request.source.name,
        source_lat=str(request.source.lat),
        source_lng=str(request.source.lng),
        dest_name=request.destination.name,
        dest_lat=str(request.destination.lat),
        dest_lng=str(request.destination.lng),
        mode_of_transport=request.vehicle_type,
        health_profile=request.health_profile,
        type="alternatives"
    )
    db_session.add(history_entry)
    db_session.commit()
    
    return data

@router.get("/history", response_model=list[schemas.RouteHistoryResponse])
async def get_route_history(
    current_user: user_models.User = Depends(get_current_user),
    db_session: Session = Depends(get_db)
):
    history = db_session.query(user_models.RouteHistory).filter(
        user_models.RouteHistory.user_id == current_user.id
    ).order_by(user_models.RouteHistory.created_at.desc()).all()
    
    return history
