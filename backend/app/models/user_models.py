from sqlalchemy import Column, Integer, String, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
import json
from ..core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    phone = Column(String, nullable=True)
    hashed_password = Column(String)
    location = Column(String, nullable=True)
    health_sensitivity = Column(String, default="medium")
    age_group = Column(String, default="adult")
    _conditions = Column('conditions', Text, default="[]")
    created_at = Column(DateTime, default=datetime.utcnow)
    
    @property
    def conditions(self):
        try:
            return json.loads(self._conditions) if self._conditions else []
        except json.JSONDecodeError:
            return []
        
    @conditions.setter
    def conditions(self, value):
        self._conditions = json.dumps(value)

class FavoriteLocation(Base):
    __tablename__ = "favorite_locations"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    name = Column(String)
    lat = Column(String)
    lng = Column(String)
    
    user = relationship("User", backref="favorites")
