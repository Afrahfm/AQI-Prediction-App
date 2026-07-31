import requests
from typing import Dict, Any
from ..core.config import settings
from .sarvam_mock import SarvamAIMockService

class SarvamAIService:
    def __init__(self):
        self.api_key = settings.SARVAM_API_KEY
        self.api_url = settings.SARVAM_API_URL
        self.headers = {
            'api-subscription-key': self.api_key,
            'Content-Type': 'application/json'
        }
        self.mock_service = SarvamAIMockService()

    def predict_aqi(self, location: Dict[str, float], weather_data: Dict[str, Any]) -> Dict[str, Any]:
        try:
            payload = {
                'location': location,
                'weather': weather_data,
                'timestamp': 'now'
            }
            response = requests.post(
                f'{self.api_url}/predict/aqi',
                json=payload,
                headers=self.headers,
                timeout=5
            )
            response.raise_for_status()
            return response.json()
        except Exception:
            return self.mock_service.predict_aqi(location, weather_data)

    def generate_health_advisory(self, aqi: int, user_profile: Dict[str, Any]) -> str:
        try:
            payload = {
                'aqi': aqi,
                'user_profile': user_profile,
                'language': 'en'
            }
            response = requests.post(
                f'{self.api_url}/generate/advisory',
                json=payload,
                headers=self.headers,
                timeout=5
            )
            response.raise_for_status()
            return response.json().get('advisory', '')
        except Exception:
            return self.mock_service.generate_health_advisory(aqi, user_profile)

    def optimize_route(self, source: Dict[str, float], destination: Dict[str, float]) -> Dict[str, Any]:
        try:
            payload = {
                'source': source,
                'destination': destination,
                'optimization': 'pollution_minimization'
            }
            response = requests.post(
                f'{self.api_url}/route/optimize',
                json=payload,
                headers=self.headers,
                timeout=5
            )
            response.raise_for_status()
            return response.json()
        except Exception:
            return self.mock_service.optimize_route(source, destination)

    def get_forecast(self, location: Dict[str, float], hours: int = 24) -> Dict[str, Any]:
        try:
            payload = {
                'location': location,
                'hours': hours,
                'include_pollutants': ['pm25', 'pm10', 'no2', 'o3', 'co']
            }
            response = requests.post(
                f'{self.api_url}/forecast/aqi',
                json=payload,
                headers=self.headers,
                timeout=5
            )
            response.raise_for_status()
            return response.json()
        except Exception:
            return self.mock_service.get_forecast(location, hours)

    def translate_text(self, text: str, target_lang: str) -> str:
        try:
            payload = {
                'input': text,
                'source_language_code': 'en-IN',
                'target_language_code': target_lang,
                'speaker_gender': 'Male',
                'mode': 'formal',
                'model': 'sarvam-translate:v1'
            }
            # Sarvam translation API is not under /v1
            base_url = self.api_url.replace('/v1', '')
            response = requests.post(
                f'{base_url}/translate',
                json=payload,
                headers=self.headers,
                timeout=5
            )
            response.raise_for_status()
            return response.json().get('translated_text', text)
        except Exception as e:
            print(f"Sarvam translation failed for '{text}': {e}")
            return self.mock_service.translate_text(text, target_lang)
