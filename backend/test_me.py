import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import SessionLocal
from app.models.user_models import User
from app.models.schemas import UserResponse

db = SessionLocal()
try:
    current_user = db.query(User).order_by(User.id.desc()).first()
    if current_user:
        profile = current_user.profile
        data_dict = {
            "id": current_user.id,
            "email": current_user.email,
            "name": current_user.name,
            "role": current_user.role,
            "created_at": current_user.created_at,
            "phone": profile.phone if profile else "",
            "location": profile.location if profile else "",
            "healthSensitivity": profile.health_sensitivity if profile else "medium",
            "ageGroup": profile.age_group if profile else "adult",
            "conditions": profile.conditions if profile else []
        }
        print("Data dict:", data_dict)
        # Test validation
        user_response = UserResponse(**data_dict)
        print("Validated response:", user_response)
    else:
        print("No users found")
except Exception as e:
    import traceback
    traceback.print_exc()
finally:
    db.close()
