from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel
import uuid
import random
import string
from fastapi_mail import FastMail, MessageSchema, ConnectionConfig, MessageType
from ...core.config import settings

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

def generate_otp(length=6):
    return ''.join(random.choices(string.digits, k=length))

from ...core.database import get_db
from ...models import user_models, schemas
from ..dependencies import get_current_user

router = APIRouter()

def get_current_admin(current_user: user_models.Admin = Depends(get_current_user)):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    return current_user

@router.get("/users", response_model=List[schemas.UserResponse])
def get_all_users(db: Session = Depends(get_db), current_admin: user_models.Admin = Depends(get_current_admin)):
    users = db.query(user_models.User).all()
    return users

@router.get("/promotions", response_model=List[schemas.AdminPromotionResponse])
def get_all_promotions(db: Session = Depends(get_db), current_admin: user_models.Admin = Depends(get_current_admin)):
    promotions = db.query(user_models.AdminPromotionRequest).order_by(user_models.AdminPromotionRequest.created_at.desc()).all()
    return promotions

@router.post("/users/{user_id}/promote-init")
async def promote_user_init(user_id: int, db: Session = Depends(get_db), current_admin: user_models.Admin = Depends(get_current_admin)):
    user = db.query(user_models.User).filter(user_models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    if user.role == "admin":
        raise HTTPException(status_code=400, detail="User is already an admin")

    # Invalidate previous pending requests
    db.query(user_models.AdminPromotionRequest).filter(
        user_models.AdminPromotionRequest.user_id == user.id,
        user_models.AdminPromotionRequest.status == "pending"
    ).update({"status": "expired"})
    
    real_admin = db.query(user_models.Admin).filter(user_models.Admin.email == current_admin.email).first()
    if not real_admin:
        raise HTTPException(status_code=403, detail="Not a valid admin profile")

    otp = generate_otp()
    promotion_request = user_models.AdminPromotionRequest(
        user_id=user.id,
        admin_id=real_admin.id,
        otp=otp,
        status="pending"
    )
    db.add(promotion_request)
    db.commit()
    
    email = user.email
    if not settings.SMTP_HOST:
        print(f"SMTP not configured. Admin Promotion OTP for {email} is {otp}")
        return {"message": "Admin promotion requested. OTP generated in logs."}
        
    try:
        message = MessageSchema(
            subject="Admin Promotion Invitation",
            recipients=[email],
            body=f"You have been invited to become an Admin. Your verification OTP is: {otp}",
            subtype=MessageType.plain
        )
        fm = FastMail(mail_config)
        await fm.send_message(message)
    except Exception as e:
        print(f"Error sending email: {e}. Admin Promotion OTP for {email} is {otp}")
        
    return {"message": "Admin promotion requested. OTP sent to user."}

class InviteRequest(BaseModel):
    role: str = "admin"

@router.post("/invites", response_model=schemas.InviteCodeResponse)
def create_invite_code(request: InviteRequest, db: Session = Depends(get_db), current_admin: user_models.Admin = Depends(get_current_admin)):
    code = str(uuid.uuid4())[:8].upper()
    db_invite = user_models.InviteCode(code=code, role=request.role)
    db.add(db_invite)
    db.commit()
    db.refresh(db_invite)
    return db_invite

@router.get("/feedback", response_model=List[schemas.FeedbackResponse])
def get_all_feedback(db: Session = Depends(get_db), current_admin: user_models.Admin = Depends(get_current_admin)):
    feedbacks = db.query(user_models.Feedback).order_by(user_models.Feedback.created_at.desc()).all()
    return feedbacks
