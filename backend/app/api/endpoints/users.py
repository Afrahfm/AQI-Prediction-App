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
