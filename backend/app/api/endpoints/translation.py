from fastapi import APIRouter
from pydantic import BaseModel
from app.services.sarvam_service import SarvamAIService

router = APIRouter()
sarvam_service = SarvamAIService()

class TranslationRequest(BaseModel):
    text: str
    target_lang: str

@router.post("")
def translate_text(request: TranslationRequest):
    result = sarvam_service.translate_text(request.text, request.target_lang)
    return {"translated_text": result}
