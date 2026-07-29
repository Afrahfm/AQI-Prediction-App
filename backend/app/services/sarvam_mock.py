import random
from datetime import datetime, timedelta

class SarvamAIMockService:
    """
    Mock implementation of Sarvam AI for development
    when API key is not available
    """
    
    def predict_aqi(self, location, weather_data):
        """Mock AQI prediction"""
        base_aqi = random.randint(30, 180)
        return {
            'aqi': base_aqi,
            'pm25': base_aqi * 0.4,
            'pm10': base_aqi * 0.5,
            'no2': random.randint(10, 40),
            'o3': random.randint(10, 30),
            'co': round(random.uniform(0.2, 2.0), 1),
            'confidence': random.randint(75, 95)
        }
    
    def generate_health_advisory(self, aqi, user_profile):
        """Mock health advisory generation"""
        if aqi <= 50:
            return "Air quality is good. Safe for all activities."
        elif aqi <= 100:
            return "Air quality is acceptable. Sensitive groups should limit outdoor activities."
        elif aqi <= 200:
            return "Moderate air quality. Everyone should limit prolonged outdoor exertion."
        elif aqi <= 300:
            return "Poor air quality. Health alert: everyone should avoid outdoor activities."
        else:
            return "Severe air quality. Stay indoors and use air purifiers."
    
    def optimize_route(self, source, destination):
        """Mock route optimization"""
        return {
            'routes': [
                {
                    'id': 'green',
                    'type': 'green',
                    'distance': round(random.uniform(7, 12), 1),
                    'duration': random.randint(20, 35),
                    'aqi_exposure': random.randint(30, 80),
                    'health_risk': 'low'
                },
                {
                    'id': 'shortest',
                    'type': 'shortest',
                    'distance': round(random.uniform(6, 10), 1),
                    'duration': random.randint(15, 25),
                    'aqi_exposure': random.randint(80, 150),
                    'health_risk': 'medium'
                },
                {
                    'id': 'scenic',
                    'type': 'scenic',
                    'distance': round(random.uniform(10, 15), 1),
                    'duration': random.randint(30, 45),
                    'aqi_exposure': random.randint(40, 100),
                    'health_risk': 'low'
                }
            ]
        }
    
    def get_forecast(self, location, hours=24):
        """Mock AQI forecast"""
        forecasts = []
        base_aqi = random.randint(30, 150)
        for i in range(hours):
            hour_offset = i // 4
            time = (datetime.now() + timedelta(hours=i)).strftime('%H:%M')
            variation = random.randint(-15, 15)
            aqi = max(10, base_aqi + variation + (hour_offset * 5))
            forecasts.append({
                'time': time,
                'aqi': aqi,
                'pm25': aqi * 0.4,
                'pm10': aqi * 0.5
            })
        return {
            'forecasts': forecasts,
            'confidence': random.randint(70, 90)
        }

    def translate_text(self, text, target_lang):
        """Mock translation"""
        if target_lang == 'en-IN' or not target_lang:
            return text
            
        mock_prefixes = {
            'hi-IN': '[Hindi] ',
            'bn-IN': '[Bengali] ',
            'mr-IN': '[Marathi] ',
            'te-IN': '[Telugu] ',
            'ta-IN': '[Tamil] ',
            'gu-IN': '[Gujarati] ',
            'ur-IN': '[Urdu] ',
            'kn-IN': '[Kannada] ',
            'or-IN': '[Odia] ',
            'ml-IN': '[Malayalam] '
        }
        prefix = mock_prefixes.get(target_lang, f'[{target_lang}] ')
        return f"{prefix}{text}"
