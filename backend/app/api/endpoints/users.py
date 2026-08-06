from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Any
from ...core.database import get_db
from ...models import user_models, schemas
from ..dependencies import get_current_user

router = APIRouter()

@router.get("/profile", response_model=schemas.UserResponse)
def get_profile(current_user: user_models.User = Depends(get_current_user)):
    profile = current_user.profile
    return {
        "id": current_user.id,
        "email": current_user.email,
        "name": current_user.name,
        "created_at": current_user.created_at,
        "phone": profile.phone if profile else "",
        "location": profile.location if profile else "",
        "healthSensitivity": profile.health_sensitivity if profile else "medium",
        "ageGroup": profile.age_group if profile else "adult",
        "conditions": profile.conditions if profile else []
    }

@router.put("/profile", response_model=schemas.UserResponse)
def update_profile(
    user_update: schemas.UserBase, 
    db: Session = Depends(get_db),
    current_user: user_models.User = Depends(get_current_user)
):
    current_user.name = user_update.name
    
    if not current_user.profile:
        current_user.profile = user_models.Profile(user_id=current_user.id)
        db.add(current_user.profile)
        
    current_user.profile.phone = user_update.phone
    current_user.profile.location = user_update.location
    current_user.profile.health_sensitivity = user_update.healthSensitivity
    current_user.profile.age_group = user_update.ageGroup
    current_user.profile.conditions = user_update.conditions
    
    db.commit()
    db.refresh(current_user)
    
    profile = current_user.profile
    return {
        "id": current_user.id,
        "email": current_user.email,
        "name": current_user.name,
        "created_at": current_user.created_at,
        "phone": profile.phone if profile else "",
        "location": profile.location if profile else "",
        "healthSensitivity": profile.health_sensitivity if profile else "medium",
        "ageGroup": profile.age_group if profile else "adult",
        "conditions": profile.conditions if profile else []
    }

@router.get("/locations", response_model=list[schemas.LocationResponse])
def get_locations(
    db: Session = Depends(get_db),
    current_user: user_models.User = Depends(get_current_user)
):
    locations = db.query(user_models.FavoriteLocation).filter(user_models.FavoriteLocation.user_id == current_user.id).all()
    return locations

@router.post("/locations", response_model=schemas.LocationResponse)
def add_location(
    location: schemas.LocationCreate,
    db: Session = Depends(get_db),
    current_user: user_models.User = Depends(get_current_user)
):
    db_location = user_models.FavoriteLocation(
        user_id=current_user.id,
        name=location.name,
        lat=location.lat,
        lng=location.lng
    )
    db.add(db_location)
    db.commit()
    db.refresh(db_location)
    return db_location

@router.delete("/locations/{location_id}")
def delete_location(
    location_id: int,
    db: Session = Depends(get_db),
    current_user: user_models.User = Depends(get_current_user)
):
    db_location = db.query(user_models.FavoriteLocation).filter(
        user_models.FavoriteLocation.id == location_id,
        user_models.FavoriteLocation.user_id == current_user.id
    ).first()
    if not db_location:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Location not found")
    
    db.delete(db_location)
    db.commit()
    return {"message": "Location deleted successfully"}
