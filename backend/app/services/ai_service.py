import re

def get_ai_response(message: str, context: str, user_role: str) -> str:
    """
    Analyzes the message and context to provide a keyword-based response
    specific to the AQI app, without calling any external LLMs.
    """
    msg_lower = message.lower()
    
    # Keyword mappings
    if re.search(r'\b(aqi|air|pollution|index|quality)\b', msg_lower):
        return "The AQI (Air Quality Index) measures how clean or polluted your air is. A lower value is better. We predict AQI using historical data and traffic information."
        
    elif re.search(r'\b(predict|forecast|future|tomorrow)\b', msg_lower):
        return "Our app predicts future AQI levels using advanced machine learning models to help you plan your activities."
        
    elif re.search(r'\b(map|route|navigate|direction)\b', msg_lower):
        return "Use the Map and Routes features to view air quality heatmaps and find the least polluted routes for your travel."
        
    elif re.search(r'\b(health|safety|alert|notification)\b', msg_lower):
        return "We provide personalized health alerts based on your profile settings. Make sure your profile reflects your health sensitivities for accurate notifications."
        
    elif re.search(r'\b(dashboard|home)\b', msg_lower):
        return "The Dashboard gives you a quick overview of the current air quality in your location and recent predictions."
        
    elif re.search(r'\b(admin|manage|users|feedback)\b', msg_lower):
        if user_role == 'admin':
            return "As an admin, you can manage users and review user feedback from the Admin Dashboard. Only authorized admins have access to these controls."
        else:
            return "Admin features are restricted to authorized administrators."
            
    # Context-aware hints
    elif "admin" in context and user_role == 'admin':
        return "You are in the Admin Panel. Here you can monitor user accounts and review their feedback to improve the application."
    
    elif "dashboard" in context:
        return "I see you are on the Dashboard. Try asking about 'predict', 'map', or 'health alerts'!"
        
    elif "route" in context or "map" in context:
        return "While on the map, you can search for a destination to find the healthiest route."
        
    elif "health" in context:
        return "This section gives you detailed health recommendations based on current AQI levels."
        
    # Default fallback
    return "I'm the AQI App Assistant. I can help you understand air quality, predictions, routes, and health alerts. Try asking 'What is AQI?' or 'How do routes work?'"
