from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from pydantic import BaseModel
import uuid

from ...core.database import get_db
from ...models import user_models, schemas
from ..dependencies import get_current_user

router = APIRouter()

def get_current_admin(current_user: user_models.User = Depends(get_current_user)):
    if current_user.role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not enough permissions"
        )
    return current_user

@router.get("/users", response_model=List[schemas.UserResponse])
def get_all_users(db: Session = Depends(get_db), current_admin: user_models.User = Depends(get_current_admin)):
    users = db.query(user_models.User).all()
    return users

class RoleUpdateRequest(BaseModel):
    role: str

@router.put("/users/{user_id}/role")
def update_user_role(user_id: int, request: RoleUpdateRequest, db: Session = Depends(get_db), current_admin: user_models.User = Depends(get_current_admin)):
    if request.role not in ["user", "admin"]:
        raise HTTPException(status_code=400, detail="Invalid role")
    
    user = db.query(user_models.User).filter(user_models.User.id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    user.role = request.role
    db.commit()
    return {"message": f"User role updated to {request.role}"}

class InviteRequest(BaseModel):
    role: str = "admin"

@router.post("/invites", response_model=schemas.InviteCodeResponse)
def create_invite_code(request: InviteRequest, db: Session = Depends(get_db), current_admin: user_models.User = Depends(get_current_admin)):
    code = str(uuid.uuid4())[:8].upper()
    db_invite = user_models.InviteCode(code=code, role=request.role)
    db.add(db_invite)
    db.commit()
    db.refresh(db_invite)
    return db_invite

@router.get("/feedback", response_model=List[schemas.FeedbackResponse])
def get_all_feedback(db: Session = Depends(get_db), current_admin: user_models.User = Depends(get_current_admin)):
    feedbacks = db.query(user_models.Feedback).order_by(user_models.Feedback.created_at.desc()).all()
    return feedbacks
