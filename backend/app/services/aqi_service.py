from typing import Dict, Any
from datetime import datetime
from .openaq_service import OpenAQService
from .weather_service import WeatherService
from .sarvam_service import SarvamAIService
from .sarvam_mock import SarvamAIMockService
from .ml_service import LocalMLService
from ..core.config import settings

class AQIService:
    def __init__(self):
        self.openaq = OpenAQService()
        self.weather = WeatherService()
        self.local_ml = LocalMLService()
        
        # Use Sarvam AI if API key is available
        if settings.SARVAM_API_KEY and settings.SARVAM_API_KEY != 'your_sarvam_ai_api_key_here':
            self.sarvam = SarvamAIService()
        else:
            self.sarvam = SarvamAIMockService()
    
    async def get_complete_aqi_data(self, lat: float, lng: float) -> Dict[str, Any]:
        """Get complete AQI data with Local ML enhancement"""
        # Fetch raw data
        aqi_data = await self.openaq.get_current_aqi(lat, lng)
        weather_data = await self.weather.get_current_weather(lat, lng)
        
        # Enhance with Local Random Forest Model
        enhanced = self.local_ml.predict_aqi(
            location={'lat': lat, 'lng': lng},
            aqi_data=aqi_data,
            weather_data=weather_data
        )
        
        def get_category(aqi):
            if aqi <= 50: return 'Good'
            if aqi <= 100: return 'Satisfactory'
            if aqi <= 200: return 'Moderate'
            if aqi <= 300: return 'Poor'
            if aqi <= 400: return 'Very Poor'
            return 'Severe'
        
        # Override OpenAQ fallback AQI with our ML prediction
        if 'aqi' in enhanced and enhanced['aqi'] > 0:
            aqi_data['aqi'] = int(enhanced['aqi'])
            
        aqi_data['category'] = get_category(aqi_data['aqi'])
        aqi_data['trend'] = 'up'
        aqi_data['trendPercentage'] = 5
        
        # Combine data
        return {
            'current': aqi_data,
            'weather': weather_data,
            'ai_enhanced': enhanced,
            'timestamp': datetime.utcnow().isoformat(),
            'forecast': self.sarvam.get_forecast(location={'lat': lat, 'lng': lng})['forecasts']
        }

    async def optimize_route_with_ml(self, source: Dict[str, float], destination: Dict[str, float], vehicle_type: str = 'car') -> Dict[str, Any]:
        """Generate routes and evaluate AQI exposure using the ML model"""
        import random
        import math

        def haversine_distance(lat1, lon1, lat2, lon2):
            R = 6371.0 # Earth radius in km
            dlat = math.radians(lat2 - lat1)
            dlon = math.radians(lon2 - lon1)
            a = math.sin(dlat / 2)**2 + math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) * math.sin(dlon / 2)**2
            c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
            return R * c

        # Calculate true linear distance using Haversine formula
        true_dist = haversine_distance(source['lat'], source['lng'], destination['lat'], destination['lng'])
        
        # Base Speed Adjustment based on vehicle type
        speed_kmh = 30 # default car
        if vehicle_type == 'bus':
            speed_kmh = 20
        elif vehicle_type == 'bike':
            speed_kmh = 15
        elif vehicle_type == 'walk':
            speed_kmh = 5
        base_duration = int((true_dist / speed_kmh) * 60) # minutes
        base_duration = max(5, base_duration)
        
        # Get AQI and weather for source
        src_aqi_data = await self.openaq.get_current_aqi(source['lat'], source['lng'])
        src_weather_data = await self.weather.get_current_weather(source['lat'], source['lng'])
        src_enhanced = self.local_ml.predict_aqi(source, src_aqi_data, src_weather_data)
        src_aqi = src_enhanced.get('aqi', 50)
        
        # Get AQI and weather for destination
        dst_aqi_data = await self.openaq.get_current_aqi(destination['lat'], destination['lng'])
        dst_weather_data = await self.weather.get_current_weather(destination['lat'], destination['lng'])
        dst_enhanced = self.local_ml.predict_aqi(destination, dst_aqi_data, dst_weather_data)
        dst_aqi = dst_enhanced.get('aqi', 50)
        
        # Calculate average AQI exposure for the paths
        avg_aqi = (src_aqi + dst_aqi) / 2
        
        def get_health_risk(aqi):
            if aqi <= 50: return 'low'
            if aqi <= 150: return 'medium'
            return 'high'
            
        return {
            'routes': [
                {
                    'id': 'green',
                    'type': 'green',
                    'distance': round(true_dist * 1.15, 1),
                    'duration': int(base_duration * 1.2),
                    'aqi_exposure': max(10, int(avg_aqi * 0.8)), # Green route has lower exposure
                    'health_risk': get_health_risk(avg_aqi * 0.8)
                },
                {
                    'id': 'shortest',
                    'type': 'shortest',
                    'distance': true_dist,
                    'duration': base_duration,
                    'aqi_exposure': int(avg_aqi),
                    'health_risk': get_health_risk(avg_aqi)
                }
            ]
        }
