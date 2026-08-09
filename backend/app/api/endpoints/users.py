from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import Any, List
from datetime import timedelta
from ...core.database import get_db
from ...models import user_models, schemas
from ..dependencies import get_current_user
from ...core.security import create_access_token
from ...core.config import settings

router = APIRouter()

@router.get("/profile", response_model=schemas.UserResponse)
def get_profile(current_user: user_models.User = Depends(get_current_user)):
    profile = current_user.profile
    return {
        "id": current_user.id,
        "email": current_user.email,
        "name": current_user.name,
        "role": current_user.role,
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
        "role": current_user.role,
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

@router.get("/me/promotions", response_model=List[schemas.AdminPromotionResponse])
def get_my_promotions(
    db: Session = Depends(get_db),
    current_user: user_models.User = Depends(get_current_user)
):
    promotions = db.query(user_models.AdminPromotionRequest).filter(
        user_models.AdminPromotionRequest.user_id == current_user.id,
        user_models.AdminPromotionRequest.status == "pending"
    ).all()
    return promotions

@router.post("/promotions/{promotion_id}/verify", response_model=schemas.Token)
def verify_promotion(
    promotion_id: int,
    request: schemas.AdminPromotionVerifyRequest,
    db: Session = Depends(get_db),
    current_user: user_models.User = Depends(get_current_user)
):
    promotion = db.query(user_models.AdminPromotionRequest).filter(
        user_models.AdminPromotionRequest.id == promotion_id,
        user_models.AdminPromotionRequest.user_id == current_user.id,
        user_models.AdminPromotionRequest.status == "pending"
    ).first()
    
    if not promotion:
        raise HTTPException(status_code=404, detail="Pending promotion not found")
        
    if promotion.otp != request.otp:
        raise HTTPException(status_code=400, detail="Invalid OTP")
        
    promotion.status = "completed"
    current_user.role = "admin"
    
    # Also add the user to the admin_profile table
    existing_admin = db.query(user_models.Admin).filter(user_models.Admin.email == current_user.email).first()
    if not existing_admin:
        new_admin_profile = user_models.Admin(
            name=current_user.name,
            email=current_user.email,
            hashed_password=current_user.hashed_password,
            role="admin"
        )
        db.add(new_admin_profile)
        
    db.commit()
    
    access_token_expires = timedelta(seconds=settings.JWT_EXPIRATION)
    access_token = create_access_token(
        subject=current_user.email, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

class RoleSwitchRequest(schemas.BaseModel):
    role: str

@router.post("/me/role", response_model=schemas.Token)
def switch_my_role(
    request: RoleSwitchRequest,
    db: Session = Depends(get_db),
    current_user: user_models.User = Depends(get_current_user)
):
    if request.role not in ["user", "admin"]:
        raise HTTPException(status_code=400, detail="Invalid role")
        
    if request.role == "admin":
        is_admin = db.query(user_models.Admin).filter(user_models.Admin.email == current_user.email).first()
        if not is_admin:
            raise HTTPException(status_code=403, detail="Not authorized to become admin without OTP promotion")
            
    current_user.role = request.role
    db.commit()
    
    from ..dependencies import create_access_token
    from ...core.config import settings
    from datetime import timedelta
    access_token_expires = timedelta(seconds=settings.JWT_EXPIRATION)
    access_token = create_access_token(
        subject=current_user.email, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}
