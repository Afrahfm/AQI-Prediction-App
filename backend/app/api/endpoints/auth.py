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
    
    assigned_role = "user"
    if user.invite_code:
        invite = db.query(user_models.InviteCode).filter(user_models.InviteCode.code == user.invite_code, user_models.InviteCode.is_used == False).first()
        if not invite:
            raise HTTPException(status_code=400, detail="Invalid or expired invite code")
        assigned_role = invite.role
        invite.is_used = True
        
    db_user = user_models.User(
        email=user.email,
        name=user.name,
        hashed_password=hashed_password,
        role=assigned_role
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
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    if not verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )

    access_token_expires = timedelta(seconds=settings.JWT_EXPIRATION)
    access_token = create_access_token(
        subject=user.email, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@router.get("/me", response_model=schemas.UserResponse)
def read_users_me(current_user: user_models.User = Depends(get_current_user)):
    return current_user

@router.post("/init-root", status_code=201)
def init_root_admin(db: Session = Depends(get_db)):
    # Initialize the root admin if it doesn't exist
    admin_email = "admin@ad.com"
    admin_user = db.query(user_models.User).filter(user_models.User.email == admin_email).first()
    if admin_user:
        return {"message": "Root admin already exists."}
        
    hashed_password = get_password_hash("12345")
    db_user = user_models.User(
        email=admin_email,
        name="Administrator",
        hashed_password=hashed_password,
        role="admin"
    )
    db_profile = user_models.Profile(
        phone="",
        location="",
        health_sensitivity="normal",
        age_group="adult",
        conditions=[]
    )
    db_user.profile = db_profile
    db.add(db_user)
    db.commit()
    return {"message": "Root admin created."}
