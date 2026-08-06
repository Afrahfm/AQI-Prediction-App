import os
import pickle
import numpy as np
from datetime import datetime
from typing import Dict, Any
import logging

logger = logging.getLogger(__name__)

class LocalMLService:
    def __init__(self):
        self.model = None
        self.model_path = os.path.join(
            os.path.dirname(os.path.dirname(os.path.dirname(os.path.dirname(__file__)))), 
            'random_forest_model.pkl'
        )
        self._load_model()

    def _load_model(self):
        try:
            if os.path.exists(self.model_path):
                # Try to load model
                with open(self.model_path, 'rb') as f:
                    self.model = pickle.load(f)
                logger.info("Successfully loaded random_forest_model.pkl")
            else:
                logger.warning(f"Model file not found at {self.model_path}")
        except Exception as e:
            logger.error(f"Error loading model: {e}")
            self.model = None

    def predict_aqi(self, location: Dict[str, float], aqi_data: Dict[str, Any], weather_data: Dict[str, Any]) -> Dict[str, Any]:
        """
        Predict AQI using the local model. Returns the format expected for ai_enhanced.
        """
        if self.model is None:
            # Fallback if model could not be loaded
            logger.warning("Model not loaded, falling back to basic calculation")
            return self._fallback_prediction(aqi_data)

        try:
            features = self._prepare_features(location, aqi_data, weather_data)
            
            # features is a 1D array, reshape for sklearn
            prediction = self.model.predict([features])
            calculated_aqi = float(prediction[0])
            
            # Constrain AQI to realistic values just in case
            calculated_aqi = max(0, min(500, calculated_aqi))

            return {
                'aqi': calculated_aqi,
                'pm25': aqi_data.get('pm25', 0),
                'pm10': aqi_data.get('pm10', 0),
                'no2': aqi_data.get('no2', 0),
                'o3': aqi_data.get('o3', 0),
                'co': aqi_data.get('co', 0),
                'confidence': 85 # Random forest approx confidence
            }
        except Exception as e:
            logger.error(f"Prediction failed: {e}")
            return self._fallback_prediction(aqi_data)

    def _prepare_features(self, location: Dict[str, float], aqi_data: Dict[str, Any], weather_data: Dict[str, Any]) -> list:
        now = datetime.now()
        
        pm25 = aqi_data.get('pm25', 10.0)
        pm10 = aqi_data.get('pm10', 20.0)
        no2 = aqi_data.get('no2', 15.0)
        o3 = aqi_data.get('o3', 25.0)
        co = aqi_data.get('co', 0.5)
        
        no = aqi_data.get('no', no2 * 0.5)
        nox = aqi_data.get('nox', no2 + no)
        nh3 = aqi_data.get('nh3', 5.0)
        so2 = aqi_data.get('so2', 5.0)
        
        temp = weather_data.get('temperature', 25.0)
        humidity = weather_data.get('humidity', 50.0)
        
        solar_rad = 150.0 
        rainfall = 0.0 
        
        lat = location.get('lat', 0.0)
        lng = location.get('lng', 0.0)
        
        month = now.month
        hour = now.hour
        day_of_week = now.weekday()
        is_weekend = 1 if day_of_week >= 5 else 0
        
        state_encoded = 0
        city_encoded = 0

        # Exact order:
        # PM2.5, PM10, Nitric Oxide, Nitrogen Dioxide, Nitrogen Oxides, Ammonia, Sulfur Dioxide, Carbon Monoxide, Ozone, Ambient Temperature, Relative Humidity, Solar Radiation, Rainfall, Latitude, Longitude, Month, Hour, DayOfWeek, Is_Weekend, State_Encoded, City_Encoded
        return [
            float(pm25), float(pm10), float(no), float(no2), float(nox), float(nh3), float(so2), float(co), float(o3),
            float(temp), float(humidity), float(solar_rad), float(rainfall),
            float(lat), float(lng), int(month), int(hour), int(day_of_week), int(is_weekend),
            int(state_encoded), int(city_encoded)
        ]

    def _fallback_prediction(self, aqi_data: Dict[str, Any]) -> Dict[str, Any]:
        return {
            'aqi': aqi_data.get('aqi', 50),
            'pm25': aqi_data.get('pm25', 0),
            'pm10': aqi_data.get('pm10', 0),
            'no2': aqi_data.get('no2', 0),
            'o3': aqi_data.get('o3', 0),
            'co': aqi_data.get('co', 0),
            'confidence': 50
        }
