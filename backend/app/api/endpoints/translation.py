from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import Optional
from ...services.sarvam_service import SarvamAIService

router = APIRouter()

class TranslationRequest(BaseModel):
    text: str
    target_lang: str

class TranslationResponse(BaseModel):
    translated_text: str

@router.post("", response_model=TranslationResponse)
async def translate_text(request: TranslationRequest):
    if not request.text:
        return TranslationResponse(translated_text="")
    
    if not request.target_lang or request.target_lang == "en-IN":
        return TranslationResponse(translated_text=request.text)

    try:
        service = SarvamAIService()
        translated = service.translate_text(request.text, request.target_lang)
        return TranslationResponse(translated_text=translated)
    except Exception as e:
        print(f"Translation API error: {e}")
        # Fallback to original text
        return TranslationResponse(translated_text=request.text)
