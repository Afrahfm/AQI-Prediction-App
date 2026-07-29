# Route models
from pydantic import BaseModel

class RoutePoint(BaseModel):
    lat: float
    lon: float
