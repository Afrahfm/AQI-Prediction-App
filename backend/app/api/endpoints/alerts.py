from fastapi import APIRouter, Depends

router = APIRouter()

@router.get("/active")
def get_active_alerts():
    return [
        {
            "id": 1,
            "type": "warning",
            "title": "High PM2.5 Alert",
            "message": "PM2.5 levels are exceeding safe limits in your area.",
            "time": "10 mins ago"
        }
    ]

@router.get("/preferences")
def get_preferences():
    return {"push": True, "email": True, "sms": False}
