from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime

class UserBase(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = ""
    location: Optional[str] = ""
    healthSensitivity: str = "medium"
    ageGroup: str = "adult"
    conditions: List[str] = []

class UserCreate(UserBase):
    password: str
    invite_code: Optional[str] = None

class UserResponse(UserBase):
    id: int
    role: str
    created_at: datetime
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class LocationCreate(BaseModel):
    name: str
    lat: Optional[str] = ""
    lng: Optional[str] = ""

class LocationResponse(LocationCreate):
    id: int
    user_id: int

    class Config:
        from_attributes = True

class InviteCodeResponse(BaseModel):
    code: str
    role: str
    is_used: bool
    created_at: datetime

    class Config:
        from_attributes = True

class FeedbackCreate(BaseModel):
    message: str

class FeedbackResponse(FeedbackCreate):
    id: int
    user_id: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True
