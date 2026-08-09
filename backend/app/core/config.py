import os
from typing import List
from pydantic_settings import BaseSettings
from dotenv import load_dotenv

load_dotenv()

class Settings(BaseSettings):
    # API Keys
    OPEN_API_KEY: str = ''
    OPENWEATHER_API_KEY: str = ''
    GOOGLE_MAPS_API_KEY: str = ''
    SARVAM_API_KEY: str = ''
    SARVAM_API_URL: str = 'https://api.sarvam.ai/v1'
    
    # Database
    DATABASE_URL: str = 'sqlite:///./aqi.db'
    MONGODB_URL: str = 'mongodb://localhost:27017/aqi_db'
    
    # JWT
    JWT_SECRET_KEY: str = 'your-secret-key-change-this'
    JWT_ALGORITHM: str = 'HS256'
    JWT_EXPIRATION: int = 86400
    # Google Auth
    GOOGLE_CLIENT_ID: str = ''
    GOOGLE_CLIENT_SECRET: str = ''
    
    # Email SMTP Settings for OTP
    SMTP_HOST: str = ''
    SMTP_PORT: int = 587
    SMTP_USER: str = ''
    SMTP_PASSWORD: str = ''
    SMTP_FROM_EMAIL: str = 'noreply@aqiprediction.com'
    
    # Server
    API_HOST: str = '0.0.0.0'
    API_PORT: int = 8000
    DEBUG: bool = True
    CORS_ORIGINS: List[str] = ["http://localhost:3000", "http://localhost:5173"]
    
    # Default Locations
    DEFAULT_LAT: float = 19.0760
    DEFAULT_LNG: float = 72.8777
    
    class Config:
        env_file = '.env'
        case_sensitive = True

settings = Settings()
