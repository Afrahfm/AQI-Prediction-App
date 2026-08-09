from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session
from ...core.database import get_db
from ..endpoints.auth import get_current_user
from ...models.user_models import User
from ...services.ai_service import get_ai_response

router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    context: str = ""

class ChatResponse(BaseModel):
    response: str

@router.post("/chat", response_model=ChatResponse)
def ai_chat(request: ChatRequest, current_user: User = Depends(get_current_user)):
    """
    Handles chat requests for the in-app AI assistant.
    Provides context-aware, keyword-based responses without external APIs.
    """
    try:
        response_text = get_ai_response(
            message=request.message,
            context=request.context,
            user_role=current_user.role
        )
        return {"response": response_text}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
