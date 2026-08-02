import requests
import json
import os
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
        self.cache_file = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), 'data', 'translations_cache.json')

    def _load_cache(self) -> dict:
        try:
            if os.path.exists(self.cache_file):
                with open(self.cache_file, 'r', encoding='utf-8') as f:
                    return json.load(f)
        except Exception as e:
            print(f"Error loading translation cache: {e}")
        return {}

    def _save_cache(self, cache_data: dict):
        try:
            os.makedirs(os.path.dirname(self.cache_file), exist_ok=True)
            with open(self.cache_file, 'w', encoding='utf-8') as f:
                json.dump(cache_data, f, ensure_ascii=False, indent=2)
        except Exception as e:
            print(f"Error saving translation cache: {e}")

    def predict_aqi(self, location: Dict[str, float], weather_data: Dict[str, Any]) -> Dict[str, Any]:
        try:
            payload = {
                'location': location,
                'weather': weather_data,
                'timestamp': 'now'
            }
            # API is out of credits, skip network request to avoid timeout delays
            raise Exception("Offline mode")
            # response = requests.post(
            #     f'{self.api_url}/predict/aqi',
            #     json=payload,
            #     headers=self.headers,
            #     timeout=5
            # )
            # response.raise_for_status()
            # return response.json()
        except Exception:
            return self.mock_service.predict_aqi(location, weather_data)

    def generate_health_advisory(self, aqi: int, user_profile: Dict[str, Any]) -> str:
        try:
            payload = {
                'aqi': aqi,
                'user_profile': user_profile,
                'language': 'en'
            }
            # API is out of credits, skip network request to avoid timeout delays
            raise Exception("Offline mode")
            # response = requests.post(
            #     f'{self.api_url}/generate/advisory',
            #     json=payload,
            #     headers=self.headers,
            #     timeout=5
            # )
            # response.raise_for_status()
            # return response.json().get('advisory', '')
        except Exception:
            return self.mock_service.generate_health_advisory(aqi, user_profile)

    def optimize_route(self, source: Dict[str, float], destination: Dict[str, float]) -> Dict[str, Any]:
        try:
            payload = {
                'source': source,
                'destination': destination,
                'optimization': 'pollution_minimization'
            }
            # API is out of credits, skip network request to avoid timeout delays
            raise Exception("Offline mode")
            # response = requests.post(
            #     f'{self.api_url}/route/optimize',
            #     json=payload,
            #     headers=self.headers,
            #     timeout=5
            # )
            # response.raise_for_status()
            # return response.json()
        except Exception:
            return self.mock_service.optimize_route(source, destination)

    def get_forecast(self, location: Dict[str, float], hours: int = 24) -> Dict[str, Any]:
        try:
            payload = {
                'location': location,
                'hours': hours,
                'include_pollutants': ['pm25', 'pm10', 'no2', 'o3', 'co']
            }
            # API is out of credits, skip network request to avoid timeout delays
            raise Exception("Offline mode")
            # response = requests.post(
            #     f'{self.api_url}/forecast/aqi',
            #     json=payload,
            #     headers=self.headers,
            #     timeout=5
            # )
            # response.raise_for_status()
            # return response.json()
        except Exception:
            return self.mock_service.get_forecast(location, hours)

    def translate_text(self, text: str, target_lang: str) -> str:
        if not text or target_lang == 'en-IN':
            return text
            
        cache = self._load_cache()
        if target_lang in cache and text in cache[target_lang]:
            return cache[target_lang][text]
            
        try:
            payload = {
                'input': text,
                'source_language_code': 'en-IN',
                'target_language_code': target_lang,
                'speaker_gender': 'Male',
                'mode': 'formal',
                'model': 'sarvam-translate:v1'
            }
            # API is out of credits, skip network request to avoid 5-second timeout delays
            raise Exception("Offline mode")
            # base_url = self.api_url.replace('/v1', '')
            # response = requests.post(
            #     f'{base_url}/translate',
            #     json=payload,
            #     headers=self.headers,
            #     timeout=5
            # )
            # response.raise_for_status()
            translated_text = response.json().get('translated_text', text)
            
            if target_lang not in cache:
                cache[target_lang] = {}
            cache[target_lang][text] = translated_text
            self._save_cache(cache)
            
            return translated_text
        except Exception as e:
            print(f"Sarvam translation failed for '{text}': {e}")
            return text
