from typing import Dict, Any
from datetime import datetime
from .openaq_service import OpenAQService
from .weather_service import WeatherService
from .sarvam_service import SarvamAIService
from .sarvam_mock import SarvamAIMockService
from ..core.config import settings

class AQIService:
    def __init__(self):
        self.openaq = OpenAQService()
        self.weather = WeatherService()
        
        # Use Sarvam AI if API key is available
        if settings.SARVAM_API_KEY and settings.SARVAM_API_KEY != 'your_sarvam_ai_api_key_here':
            self.sarvam = SarvamAIService()
        else:
            self.sarvam = SarvamAIMockService()
    
    async def get_complete_aqi_data(self, lat: float, lng: float) -> Dict[str, Any]:
        """Get complete AQI data with Sarvam AI enhancement"""
        # Fetch raw data
        aqi_data = await self.openaq.get_current_aqi(lat, lng)
        weather_data = await self.weather.get_current_weather(lat, lng)
        
        # Enhance with Sarvam AI
        enhanced = self.sarvam.predict_aqi(
            location={'lat': lat, 'lng': lng},
            weather_data=weather_data
        )
        
        def get_category(aqi):
            if aqi <= 50: return 'Good'
            if aqi <= 100: return 'Satisfactory'
            if aqi <= 200: return 'Moderate'
            if aqi <= 300: return 'Poor'
            if aqi <= 400: return 'Very Poor'
            return 'Severe'
        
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
