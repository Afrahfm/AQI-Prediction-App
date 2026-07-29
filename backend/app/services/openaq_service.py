import aiohttp
import random
from typing import Dict, Any
from ..core.config import settings

class OpenAQService:
    def __init__(self):
        self.api_key = settings.OPEN_API_KEY
        self.base_url = 'https://api.openaq.org/v2'
        self.headers = {
            'X-API-Key': self.api_key,
            'Content-Type': 'application/json'
        } if self.api_key else {}
    
    async def get_current_aqi(self, lat: float, lng: float) -> Dict[str, Any]:
        """Fetch current AQI from OpenAQ API"""
        if not self.api_key:
            return self._get_mock_aqi(lat, lng)

        timeout = aiohttp.ClientTimeout(total=5)
        async with aiohttp.ClientSession(timeout=timeout) as session:
            url = f'{self.base_url}/locations'
            params = {
                'coordinates': f'{lat},{lng}',
                'radius': 10000,
                'limit': 1
            }
            try:
                async with session.get(url, headers=self.headers, params=params) as response:
                    data = await response.json()
                    if data.get('results'):
                        return self._parse_aqi_data(data['results'][0])
                    return self._get_mock_aqi(lat, lng)
            except Exception:
                return self._get_mock_aqi(lat, lng)
    
    def _parse_aqi_data(self, location_data: Dict) -> Dict:
        """Parse OpenAQ response into standard format"""
        parameters = location_data.get('parameters', [])
        result = {
            'aqi': 0, 'pm25': 0, 'pm10': 0, 'no2': 0, 'o3': 0, 'co': 0
        }
        
        for param in parameters:
            param_id = param.get('parameter')
            value = param.get('lastValue')
            if param_id in result:
                result[param_id] = value
        
        result['aqi'] = self._calculate_aqi(result)
        return result
    
    def _calculate_aqi(self, pollutants: Dict) -> int:
        """Calculate AQI from pollutant values"""
        aqi_values = []
        if pollutants.get('pm25'): aqi_values.append(pollutants['pm25'] * 1.5)
        if pollutants.get('pm10'): aqi_values.append(pollutants['pm10'])
        if pollutants.get('no2'): aqi_values.append(pollutants['no2'] * 0.8)
        if pollutants.get('o3'): aqi_values.append(pollutants['o3'] * 0.6)
        
        return int(sum(aqi_values) / len(aqi_values)) if aqi_values else 50
    
    def _get_mock_aqi(self, lat: float, lng: float) -> Dict:
        """Fallback mock data if API fails"""
        base_aqi = random.randint(30, 180)
        return {
            'aqi': base_aqi,
            'pm25': base_aqi * 0.4,
            'pm10': base_aqi * 0.5,
            'no2': random.randint(10, 40),
            'o3': random.randint(10, 30),
            'co': round(random.uniform(0.2, 2.0), 1)
        }
