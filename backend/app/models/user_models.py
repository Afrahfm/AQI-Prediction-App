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
    hashed_password = Column(String)
    role = Column(String, default="user") # user, admin
    created_at = Column(DateTime, default=datetime.utcnow)
    
    profile = relationship("Profile", back_populates="user", uselist=False, cascade="all, delete-orphan")
    feedbacks = relationship("Feedback", back_populates="user", cascade="all, delete-orphan")
    route_history = relationship("RouteHistory", back_populates="user", cascade="all, delete-orphan")

class RouteHistory(Base):
    __tablename__ = "route_history"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    
    # Source details
    source_name = Column(String)
    source_lat = Column(String)
    source_lng = Column(String)
    
    # Destination details
    dest_name = Column(String)
    dest_lat = Column(String)
    dest_lng = Column(String)
    
    # Query parameters
    mode_of_transport = Column(String, default="car")
    health_profile = Column(String, default="normal")
    type = Column(String) # exposure, alternatives
    
    # We can store the full route response as JSON string if we want, 
    # but for history just the request details are usually enough
    # route_data = Column(Text, nullable=True) 
    
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="route_history")

class Profile(Base):
    __tablename__ = "profiles"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    phone = Column(String, nullable=True)
    location = Column(String, nullable=True)
    health_sensitivity = Column(String, default="medium")
    age_group = Column(String, default="adult")
    _conditions = Column('conditions', Text, default="[]")
    
    user = relationship("User", back_populates="profile")
    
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

class InviteCode(Base):
    __tablename__ = "invite_codes"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String, unique=True, index=True)
    role = Column(String, default="admin")
    is_used = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class Feedback(Base):
    __tablename__ = "feedbacks"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    message = Column(Text)
    rating = Column(Integer, nullable=True)
    status = Column(String, default="pending") # pending, reviewed
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", back_populates="feedbacks")

class AdminPromotionRequest(Base):
    __tablename__ = "admin_promotions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    admin_id = Column(Integer, ForeignKey("admin_profile.id"))
    otp = Column(String)
    status = Column(String, default="pending") # pending, completed, expired
    created_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship("User", foreign_keys=[user_id])
    admin = relationship("Admin", foreign_keys=[admin_id])

class Admin(Base):
    __tablename__ = "admin_profile"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String, default="admin")
    created_at = Column(DateTime, default=datetime.utcnow)
