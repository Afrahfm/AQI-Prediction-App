import json

filepath = 'c:/Users/afrah/OneDrive/Desktop/AQI Prediction App/backend/data/translations_cache.json'
with open(filepath, 'r', encoding='utf-8') as f:
    data = json.load(f)

patches = {
    'ml-IN': {
        'Dashboard Overview': 'ഡാഷ്‌ബോർഡ് അവലോകനം',
        'AERIS Intelligence for': 'AERIS ഇൻ്റലിജൻസ് -',
        'Download Report': 'റിപ്പോർട്ട് ഡൗൺലോഡ് ചെയ്യുക',
        'Download PDF': 'PDF ഡൗൺലോഡ് ചെയ്യുക',
        'Download Text': 'ടെക്സ്റ്റ് ഡൗൺലോഡ് ചെയ്യുക',
        'Share Insights': 'വിവരങ്ങൾ പങ്കിടുക',
        'Current AQI': 'നിലവിലെ AQI',
        'Prediction Accuracy': 'പ്രവചന കൃത്യത',
        'Health Risk': 'ആരോഗ്യ അപകടസാധ്യത',
        'Active Alerts': 'സജീവ അലേർട്ടുകൾ',
        'Health Recommendations': 'ആരോഗ്യ ശുപാർശകൾ',
        'Smart Route Available': 'സ്മാർട്ട് റൂട്ട് ലഭ്യമാണ്',
        'We found a route with 45% less pollution exposure.': '45% കുറഞ്ഞ മലിനീകരണമുള്ള ഒരു റൂട്ട് ഞങ്ങൾ കണ്ടെത്തി.',
        'Plan Clean Route': 'വൃത്തിയുള്ള റൂട്ട് പ്ലാൻ ചെയ്യുക',
        'View Map': 'മാപ്പ് കാണുക',
        'Pollutant Breakdown': 'മലിനീകരണ ഘടകങ്ങൾ',
        'Weather Conditions': 'കാലാവസ്ഥ',
        'Wind Speed': 'കാറ്റിൻ്റെ വേഗത',
        'Humidity': 'ഈർപ്പം',
        'Temperature': 'താപനില',
        'Pressure': 'മർദ്ദം',
        'Rain Prob.': 'മഴ സാധ്യത',
        'AERIS Prediction AI': 'AERIS പ്രവചന AI',
        "Today's AQI": 'ഇന്നത്തെ AQI',
        "Tomorrow's AQI": 'നാളത്തെ AQI',
        'Confidence': 'ആത്മവിശ്വാസം',
        'Model: Deep Learning LSTM (v2.4)': 'മോഡൽ: ഡീപ് ലേണിംഗ് LSTM (v2.4)',
        'High Accuracy': 'ഉയർന്ന കൃത്യത',
        'Source': 'ഉറവിടം',
        'Destination': 'ലക്ഷ്യസ്ഥാനം'
    },
    'hi-IN': {
        'Dashboard Overview': 'डैशबोर्ड अवलोकन',
        'AERIS Intelligence for': 'AERIS इंटेलिजेंस -',
        'Download Report': 'रिपोर्ट डाउनलोड करें',
        'Download PDF': 'PDF डाउनलोड करें',
        'Download Text': 'टेक्स्ट डाउनलोड करें',
        'Share Insights': 'अंतर्दृष्टि साझा करें',
        'Current AQI': 'वर्तमान AQI',
        'Prediction Accuracy': 'भविष्यवाणी सटीकता',
        'Health Risk': 'स्वास्थ्य जोखिम',
        'Active Alerts': 'सक्रिय अलर्ट',
        'Health Recommendations': 'स्वास्थ्य सिफ़ारिशें',
        'Smart Route Available': 'स्मार्ट रूट उपलब्ध',
        'We found a route with 45% less pollution exposure.': 'हमें 45% कम प्रदूषण वाला रूट मिला है।',
        'Plan Clean Route': 'स्वच्छ रूट की योजना बनाएं',
        'View Map': 'मानचित्र देखें',
        'Pollutant Breakdown': 'प्रदूषक विश्लेषण',
        'Weather Conditions': 'मौसम की स्थिति',
        'Wind Speed': 'हवा की गति',
        'Humidity': 'नमी',
        'Temperature': 'तापमान',
        'Pressure': 'दबाव',
        'Rain Prob.': 'बारिश की संभावना',
        'AERIS Prediction AI': 'AERIS प्रेडिक्शन AI',
        "Today's AQI": 'आज का AQI',
        "Tomorrow's AQI": 'कल का AQI',
        'Confidence': 'आत्मविश्वास',
        'Model: Deep Learning LSTM (v2.4)': 'मॉडल: डीप लर्निंग LSTM (v2.4)',
        'High Accuracy': 'उच्च सटीकता',
        'Source': 'स्रोत',
        'Destination': 'गंतव्य'
    }
}

for lang, updates in patches.items():
    if lang not in data:
        data[lang] = {}
    for k, v in updates.items():
        data[lang][k] = v

with open(filepath, 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print('Successfully patched Malayalam and Hindi translations for dashboard!')
