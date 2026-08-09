import sys
import os

# Add the backend directory to path to allow importing app modules
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import SessionLocal
from app.models.user_models import User
from app.core.security import get_password_hash

db = SessionLocal()
try:
    user = db.query(User).filter(User.email == "nasthu1707@gmail.com").first()
    if user:
        print(f"Found user: {user.name}")
        print(f"Current hashed_password: {user.hashed_password}")
        
        # Hash the new password "1234"
        new_hash = get_password_hash("1234")
        user.hashed_password = new_hash
        db.commit()
        
        print("Successfully updated password to '1234'")
    else:
        print("User not found!")
finally:
    db.close()
