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
    is_verified_admin: bool = False
    can_toggle_role: bool = False
    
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
    rating: Optional[int] = None

class FeedbackResponse(FeedbackCreate):
    id: int
    user_id: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True

class GoogleLoginRequest(BaseModel):
    token: str

class ForgotPasswordRequest(BaseModel):
    email: EmailStr

class ForgotPasswordVerifyRequest(BaseModel):
    email: EmailStr
    otp: str
    new_password: str

class AdminPromotionResponse(BaseModel):
    id: int
    user_id: int
    admin_id: int
    status: str
    created_at: datetime
    user: UserResponse

    class Config:
        from_attributes = True

class AdminPromotionVerifyRequest(BaseModel):
    otp: str

class RouteHistoryBase(BaseModel):
    source_name: str
    source_lat: str
    source_lng: str
    dest_name: str
    dest_lat: str
    dest_lng: str
    mode_of_transport: str
    health_profile: str
    type: str

class RouteHistoryCreate(RouteHistoryBase):
    pass

class RouteHistoryResponse(RouteHistoryBase):
    id: int
    user_id: int
    created_at: datetime

    class Config:
        from_attributes = True
