from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import Any
from ...core.database import get_db
from ...models import user_models, schemas
from ..dependencies import get_current_user

router = APIRouter()

@router.get("/profile", response_model=schemas.UserResponse)
def get_profile(current_user: user_models.User = Depends(get_current_user)):
    return current_user

@router.put("/profile", response_model=schemas.UserResponse)
def update_profile(
    user_update: schemas.UserBase, 
    db: Session = Depends(get_db),
    current_user: user_models.User = Depends(get_current_user)
):
    current_user.name = user_update.name
    current_user.phone = user_update.phone
    current_user.location = user_update.location
    current_user.health_sensitivity = user_update.healthSensitivity
    current_user.age_group = user_update.ageGroup
    current_user.conditions = user_update.conditions
    
    db.commit()
    db.refresh(current_user)
    return current_user
