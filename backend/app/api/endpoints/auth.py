from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
from ...core.database import get_db
from ...core.security import verify_password, get_password_hash, create_access_token
from ...core.config import settings
from ...models import user_models, schemas
from ..dependencies import get_current_user

router = APIRouter()

@router.post("/register", response_model=schemas.UserResponse)
def register(user: schemas.UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(user_models.User).filter(user_models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = get_password_hash(user.password)
    db_user = user_models.User(
        email=user.email,
        name=user.name,
        hashed_password=hashed_password
    )
    db_profile = user_models.Profile(
        phone=user.phone,
        location=user.location,
        health_sensitivity=user.healthSensitivity,
        age_group=user.ageGroup,
        conditions=user.conditions
    )
    db_user.profile = db_profile
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

@router.post("/login", response_model=schemas.Token)
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(user_models.User).filter(user_models.User.email == form_data.username).first()
    
    # If user doesn't exist, auto-create them to satisfy 'Accepts any email/password' demo requirement
    if not user:
        hashed_password = get_password_hash(form_data.password)
        user = user_models.User(
            email=form_data.username,
            name=form_data.username.split('@')[0],
            hashed_password=hashed_password
        )
        profile = user_models.Profile(
            phone="",
            location="Mumbai",
            health_sensitivity="low",
            age_group="adult",
            conditions=[]
        )
        user.profile = profile
        db.add(user)
        db.commit()
        db.refresh(user)
    elif not verify_password(form_data.password, user.hashed_password):
        # For seamless demo, if password is wrong, we still let them in or update it?
        # Actually, let's just accept it and update the password for the demo
        user.hashed_password = get_password_hash(form_data.password)
        db.commit()

    access_token_expires = timedelta(seconds=settings.JWT_EXPIRATION)
    access_token = create_access_token(
        subject=user.email, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/me", response_model=schemas.UserResponse)
def read_users_me(current_user: user_models.User = Depends(get_current_user)):
    return current_user
