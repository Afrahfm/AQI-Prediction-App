import json

filepath = 'c:/Users/afrah/OneDrive/Desktop/AQI Prediction App/backend/data/translations_cache.json'
with open(filepath, 'r', encoding='utf-8') as f:
    data = json.load(f)

patches = {
    'ta-IN': {
        'Dashboard Overview': 'முகப்புப்பலகை கண்ணோட்டம்',
        'AERIS Intelligence for': 'AERIS நுண்ணறிவு -',
        'Download Report': 'அறிக்கையைப் பதிவிறக்குக',
        'Download PDF': 'PDF பதிவிறக்குக',
        'Download Text': 'உரை பதிவிறக்குக',
        'Share Insights': 'விவரங்களைப் பகிர்க',
        'Current AQI': 'தற்போதைய AQI',
        'Prediction Accuracy': 'கணிப்பு துல்லியம்',
        'Health Risk': 'சுகாதார ஆபத்து',
        'Active Alerts': 'செயலில் உள்ள எச்சரிக்கைகள்',
        'Health Recommendations': 'சுகாதார பரிந்துரைகள்',
        'Smart Route Available': 'ஸ்மார்ட் பாதை கிடைக்கிறது',
        'We found a route with 45% less pollution exposure.': '45% குறைவான மாசு பாதிப்புள்ள ஒரு பாதையை நாங்கள் கண்டறிந்துள்ளோம்.',
        'Plan Clean Route': 'சுத்தமான பாதையை திட்டமிடுக',
        'View Map': 'வரைபடத்தைக் காண்க',
        'Pollutant Breakdown': 'மாசுபடுத்திகள் பகுப்பாய்வு',
        'Weather Conditions': 'வானிலை நிலவரம்',
        'Wind Speed': 'காற்றின் வேகம்',
        'Humidity': 'ஈரப்பதம்',
        'Temperature': 'வெப்பநிலை',
        'Pressure': 'அழுத்தம்',
        'Rain Prob.': 'மழை வாய்ப்பு',
        'AERIS Prediction AI': 'AERIS கணிப்பு AI',
        "Today's AQI": 'இன்றைய AQI',
        "Tomorrow's AQI": 'நாளைய AQI',
        'Confidence': 'நம்பிக்கை',
        'Model: Deep Learning LSTM (v2.4)': 'மாதிரி: Deep Learning LSTM (v2.4)',
        'High Accuracy': 'உயர் துல்லியம்',
        'Source': 'மூலம்',
        'Destination': 'இலக்கு'
    },
    'te-IN': {
        'Dashboard Overview': 'డాష్‌బోర్డ్ అవలోకనం',
        'AERIS Intelligence for': 'AERIS ఇంటెలిజెన్స్ - ',
        'Download Report': 'నివేదికను డౌన్‌లోడ్ చేయండి',
        'Download PDF': 'PDF డౌన్‌లోడ్ చేయండి',
        'Download Text': 'టెక్స్ట్ డౌన్‌లోడ్ చేయండి',
        'Share Insights': 'అంతర్దృష్టులను భాగస్వామ్యం చేయండి',
        'Current AQI': 'ప్రస్తుత AQI',
        'Prediction Accuracy': 'అంచనా ఖచ్చితత్వం',
        'Health Risk': 'ఆరోగ్య ప్రమాదం',
        'Active Alerts': 'క్రియాశీల హెచ్చరికలు',
        'Health Recommendations': 'ఆరోగ్య సిఫార్సులు',
        'Smart Route Available': 'స్మార్ట్ మార్గం అందుబాటులో ఉంది',
        'We found a route with 45% less pollution exposure.': '45% తక్కువ కాలుష్య ప్రభావం ఉన్న మార్గాన్ని మేము కనుగొన్నాము.',
        'Plan Clean Route': 'క్లీన్ రూట్‌ని ప్లాన్ చేయండి',
        'View Map': 'మ్యాప్ వీక్షించండి',
        'Pollutant Breakdown': 'కాలుష్య కారకాల విచ్ఛిన్నం',
        'Weather Conditions': 'వాతావరణ పరిస్థితులు',
        'Wind Speed': 'గాలి వేగం',
        'Humidity': 'తేమ',
        'Temperature': 'ఉష్ణోగ్రత',
        'Pressure': 'ఒత్తిడి',
        'Rain Prob.': 'వర్షం అవకాశం',
        'AERIS Prediction AI': 'AERIS అంచనా AI',
        "Today's AQI": 'నేటి AQI',
        "Tomorrow's AQI": 'రేపటి AQI',
        'Confidence': 'నమ్మకం',
        'Model: Deep Learning LSTM (v2.4)': 'మోడల్: డీప్ లెర్నింగ్ LSTM (v2.4)',
        'High Accuracy': 'అధిక ఖచ్చితత్వం',
        'Source': 'మూలం',
        'Destination': 'గమ్యం'
    }
}

for lang, updates in patches.items():
    if lang not in data:
        data[lang] = {}
    for k, v in updates.items():
        data[lang][k] = v

with open(filepath, 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print('Successfully patched translations for dashboard!')
