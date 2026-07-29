import aiohttp
from typing import Dict, Any
from ..core.config import settings

class WeatherService:
    def __init__(self):
        self.api_key = settings.OPENWEATHER_API_KEY
        self.base_url = 'https://api.openweathermap.org/data/2.5'
    
    async def get_current_weather(self, lat: float, lng: float) -> Dict[str, Any]:
        """Fetch current weather from OpenWeatherMap"""
        if not self.api_key:
            return self._get_mock_weather()
            
        timeout = aiohttp.ClientTimeout(total=5)
        async with aiohttp.ClientSession(timeout=timeout) as session:
            url = f'{self.base_url}/weather'
            params = {
                'lat': lat,
                'lon': lng,
                'appid': self.api_key,
                'units': 'metric'
            }
            try:
                async with session.get(url, params=params) as response:
                    if response.status == 200:
                        data = await response.json()
                        return {
                            'temperature': data['main']['temp'],
                            'humidity': data['main']['humidity'],
                            'wind_speed': data['wind']['speed'],
                            'pressure': data['main']['pressure'],
                            'weather': data['weather'][0]['description']
                        }
                    return self._get_mock_weather()
            except Exception:
                return self._get_mock_weather()
    
    def _get_mock_weather(self) -> Dict:
        """Fallback mock weather data"""
        import random
        return {
            'temperature': round(random.uniform(20, 35), 1),
            'humidity': random.randint(40, 80),
            'wind_speed': round(random.uniform(0, 20), 1),
            'pressure': random.randint(1000, 1020),
            'weather': ['Clear', 'Cloudy', 'Hazy'][random.randint(0, 2)]
        }
