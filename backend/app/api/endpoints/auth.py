from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from datetime import timedelta
from ...core.database import get_db
from ...core.security import verify_password, get_password_hash, create_access_token
from ...core.config import settings
from ...models import user_models, schemas
from ..dependencies import get_current_user
from google.oauth2 import id_token
from google.auth.transport import requests as google_requests
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
import random
import string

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
        user = db.query(user_models.Admin).filter(user_models.Admin.email == form_data.username).first()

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
def read_users_me(current_user: user_models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = getattr(current_user, 'profile', None)
    
    is_verified_admin = False
    can_toggle_role = False
    if db:
        has_admin = db.query(user_models.Admin).filter(user_models.Admin.email == current_user.email).first() is not None
        has_user = db.query(user_models.User).filter(user_models.User.email == current_user.email).first() is not None
        is_verified_admin = has_admin
        can_toggle_role = has_admin and has_user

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
        "conditions": profile.conditions if profile else [],
        "is_verified_admin": is_verified_admin,
        "can_toggle_role": can_toggle_role
    }

@router.post("/init-root", status_code=201)
def init_root_admin(db: Session = Depends(get_db)):
    # Initialize the root admin if it doesn't exist
    admin_email = "admin@ad.com"
    admin_user = db.query(user_models.Admin).filter(user_models.Admin.email == admin_email).first()
    if admin_user:
        return {"message": "Root admin already exists."}
        
    hashed_password = get_password_hash("12345")
    db_admin = user_models.Admin(
        email=admin_email,
        name="Administrator",
        hashed_password=hashed_password,
        role="admin"
    )
    db.add(db_admin)
    db.commit()
    return {"message": "Root admin created."}

# Mail config and OTP store
mail_config = ConnectionConfig(
    MAIL_USERNAME=settings.SMTP_USER,
    MAIL_PASSWORD=settings.SMTP_PASSWORD,
    MAIL_FROM=settings.SMTP_FROM_EMAIL,
    MAIL_PORT=settings.SMTP_PORT,
    MAIL_SERVER=settings.SMTP_HOST,
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True,
    VALIDATE_CERTS=True
)
otp_store = {}

def generate_otp(length=6):
    return ''.join(random.choices(string.digits, k=length))

@router.post("/google-login", response_model=schemas.Token)
def google_login(request: schemas.GoogleLoginRequest, db: Session = Depends(get_db)):
    try:
        # Verify Google token
        idinfo = id_token.verify_oauth2_token(
            request.token, google_requests.Request(), settings.GOOGLE_CLIENT_ID
        )
        email = idinfo['email']
        name = idinfo.get('name', '')
        
        user = db.query(user_models.User).filter(user_models.User.email == email).first()
        if not user:
            # Create user on the fly
            random_password = ''.join(random.choices(string.ascii_letters + string.digits, k=32))
            hashed_password = get_password_hash(random_password)
            user = user_models.User(
                email=email,
                name=name or email.split('@')[0],
                hashed_password=hashed_password,
                role="user"
            )
            db_profile = user_models.Profile(
                phone="", location="", health_sensitivity="medium", age_group="adult", conditions=[]
            )
            user.profile = db_profile
            db.add(user)
            db.commit()
            db.refresh(user)
            
        access_token_expires = timedelta(seconds=settings.JWT_EXPIRATION)
        access_token = create_access_token(
            subject=user.email, expires_delta=access_token_expires
        )
        return {"access_token": access_token, "token_type": "bearer"}
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid Google token")

@router.post("/forgot-password")
async def forgot_password(request: schemas.ForgotPasswordRequest, db: Session = Depends(get_db)):
    email = request.email
        
    otp = generate_otp()
    otp_store[email] = otp
    
    if not settings.SMTP_HOST:
        print(f"SMTP not configured. OTP for {email} is {otp}")
        return {"message": "If the email is registered, an OTP has been sent."}
        
    try:
        message = MessageSchema(
            subject="Your Password Reset OTP",
            recipients=[email],
            body=f"Your OTP for password reset is: {otp}",
            subtype=MessageType.plain
        )
        fm = FastMail(mail_config)
        await fm.send_message(message)
    except Exception as e:
        print(f"Error sending email: {e}. OTP for {email} is {otp}")
        
    return {"message": "If the email is registered, an OTP has been sent."}

@router.post("/forgot-password-verify", response_model=schemas.Token)
def forgot_password_verify(request: schemas.ForgotPasswordVerifyRequest, db: Session = Depends(get_db)):
    email = request.email
    
    if email not in otp_store or otp_store[email] != request.otp:
        raise HTTPException(status_code=400, detail="Invalid or expired OTP")
    
    del otp_store[email]
    
    user = db.query(user_models.User).filter(user_models.User.email == email).first()
    hashed_password = get_password_hash(request.new_password)
    
    if not user:
        # Create new user
        user = user_models.User(
            email=email,
            name=email.split('@')[0], # Fallback name
            hashed_password=hashed_password,
            role="user"
        )
        db_profile = user_models.Profile(
            phone="", location="", health_sensitivity="medium", age_group="adult", conditions=[]
        )
        user.profile = db_profile
        db.add(user)
    else:
        # Update existing user's password
        user.hashed_password = hashed_password
        
    db.commit()
    db.refresh(user)
    
    access_token_expires = timedelta(seconds=settings.JWT_EXPIRATION)
    access_token = create_access_token(
        subject=user.email, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}
