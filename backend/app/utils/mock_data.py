import random
from datetime import datetime, timedelta

def get_mock_aqi_data(lat: float, lon: float):
    return {
        "aqi": random.randint(30, 250),
        "pm25": round(random.uniform(10, 100), 2),
        "pm10": round(random.uniform(20, 150), 2),
        "no2": round(random.uniform(5, 50), 2),
        "o3": round(random.uniform(10, 80), 2),
        "co": round(random.uniform(0.1, 2.0), 2),
        "dominentpol": "pm25",
        "station": f"Station near {round(lat, 2)}, {round(lon, 2)}"
    }

def get_mock_forecast():
    base_time = datetime.now()
    forecast = []
    current_aqi = random.randint(50, 150)
    for i in range(1, 25): # 24 hour forecast
        current_aqi += random.randint(-15, 15)
        current_aqi = max(0, min(500, current_aqi))
        forecast.append({
            "hour": (base_time + timedelta(hours=i)).strftime("%H:00"),
            "timestamp": (base_time + timedelta(hours=i)).isoformat(),
            "aqi": current_aqi,
        })
    return forecast

def get_mock_stations():
    stations = []
    # Create some mock stations near a default location (e.g. SF)
    base_lat = 37.7749
    base_lon = -122.4194
    for i in range(10):
        stations.append({
            "id": f"st-{i}",
            "name": f"Station {i}",
            "lat": base_lat + random.uniform(-0.1, 0.1),
            "lon": base_lon + random.uniform(-0.1, 0.1),
            "aqi": random.randint(20, 200)
        })
    return stations
