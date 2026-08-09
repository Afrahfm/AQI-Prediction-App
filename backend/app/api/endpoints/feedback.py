from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from ...core.database import get_db
from ...models import user_models, schemas
from ..dependencies import get_current_user

router = APIRouter()

@router.post("/", response_model=schemas.FeedbackResponse)
def submit_feedback(feedback: schemas.FeedbackCreate, db: Session = Depends(get_db), current_user: user_models.User = Depends(get_current_user)):
    db_feedback = user_models.Feedback(
        user_id=current_user.id,
        message=feedback.message,
        rating=feedback.rating
    )
    db.add(db_feedback)
    db.commit()
    db.refresh(db_feedback)
    return db_feedback
