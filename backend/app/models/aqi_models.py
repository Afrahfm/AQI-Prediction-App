# AQI models
from pydantic import BaseModel

class AQIReading(BaseModel):
    aqi: int
    pm25: float
    pm10: float
    no2: float
    o3: float
    co: float
    station: str
