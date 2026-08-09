import json

filepath = 'c:/Users/afrah/OneDrive/Desktop/AQI Prediction App/backend/data/translations_cache.json'
with open(filepath, 'r', encoding='utf-8') as f:
    data = json.load(f)

patches = {
    'te-IN': {
        'Route History': 'మార్గం చరిత్ర',
        'Source': 'మూలం',
        'Destination': 'గమ్యం',
        'Mode': 'ప్రయాణ విధానం',
        'Recommended Cities AQI': 'సిఫార్సు చేయబడిన నగరాల AQI',
        'ID': 'ఐడి',
        'Feedback': 'అభిప్రాయం',
        'Submit Feedback': 'అభిప్రాయాన్ని సమర్పించండి',
        'Help us improve AirQualityAI by sharing your thoughts or reporting issues.': 'మీ అభిప్రాయాలను పంచుకోవడం ద్వారా లేదా సమస్యలను నివేదించడం ద్వారా AirQualityAIని మెరుగుపరచడంలో మాకు సహాయపడండి.',
        'Write your feedback, suggestions, or bug reports here...': 'మీ అభిప్రాయం, సూచనలు లేదా బగ్ నివేదికలను ఇక్కడ రాయండి...',
        'Sent Successfully!': 'విజయవంతంగా పంపబడింది!',
        'How would you rate your experience?': 'మీ అనుభవాన్ని ఎలా రేట్ చేస్తారు?'
    },
    'ta-IN': {
        'Route History': 'பாதை வரலாறு',
        'Source': 'மூலம்',
        'Destination': 'இலக்கு',
        'Mode': 'பயண முறை',
        'Recommended Cities AQI': 'பரிந்துரைக்கப்பட்ட நகரங்களின் AQI',
        'ID': 'ஐடி',
        'Feedback': 'பின்னூட்டம்',
        'Submit Feedback': 'பின்னூட்டத்தை சமர்ப்பிக்கவும்',
        'Help us improve AirQualityAI by sharing your thoughts or reporting issues.': 'உங்கள் கருத்துக்களைப் பகிர்வதன் மூலம் அல்லது சிக்கல்களைப் புகாரளிப்பதன் மூலம் AirQualityAI ஐ மேம்படுத்த எங்களுக்கு உதவுங்கள்.',
        'Write your feedback, suggestions, or bug reports here...': 'உங்கள் பின்னூட்டம், பரிந்துரைகள் அல்லது பிழை அறிக்கைகளை இங்கே எழுதவும்...',
        'Sent Successfully!': 'வெற்றிகரமாக அனுப்பப்பட்டது!',
        'How would you rate your experience?': 'உங்கள் அனுபவத்தை எவ்வாறு மதிப்பிடுவீர்கள்?'
    },
    'ml-IN': {
        'Route History': 'റൂട്ട് ചരിത്രം',
        'Source': 'ഉറവിടം',
        'Destination': 'ലക്ഷ്യസ്ഥാനം',
        'Mode': 'യാത്രാ രീതി',
        'Recommended Cities AQI': 'ശുപാർശ ചെയ്യുന്ന നഗരങ്ങളുടെ AQI',
        'ID': 'ഐഡി',
        'Feedback': 'ഫീഡ്ബാക്ക്',
        'Submit Feedback': 'ഫീഡ്ബാക്ക് സമർപ്പിക്കുക',
        'Help us improve AirQualityAI by sharing your thoughts or reporting issues.': 'നിങ്ങളുടെ അഭിപ്രായങ്ങൾ പങ്കിടുന്നതിലൂടെയോ പ്രശ്നങ്ങൾ റിപ്പോർട്ട് ചെയ്യുന്നതിലൂടെയോ AirQualityAI മെച്ചപ്പെടുത്താൻ ഞങ്ങളെ സഹായിക്കുക.',
        'Write your feedback, suggestions, or bug reports here...': 'നിങ്ങളുടെ ഫീഡ്ബാക്ക്, നിർദ്ദേശങ്ങൾ അല്ലെങ്കിൽ ബഗ് റിപ്പോർട്ടുകൾ ഇവിടെ എഴുതുക...',
        'Sent Successfully!': 'വിജയകരമായി അയച്ചു!',
        'How would you rate your experience?': 'നിങ്ങളുടെ അനുഭവം നിങ്ങൾ എങ്ങനെ വിലയിരുത്തും?'
    },
    'hi-IN': {
        'Route History': 'मार्ग इतिहास',
        'Source': 'स्रोत',
        'Destination': 'गंतव्य',
        'Mode': 'वाहन',
        'Recommended Cities AQI': 'अनुशंसित शहरों का AQI',
        'ID': 'आईडी',
        'Feedback': 'प्रतिक्रिया',
        'Submit Feedback': 'प्रतिक्रिया जमा करें',
        'Help us improve AirQualityAI by sharing your thoughts or reporting issues.': 'अपने विचार साझा करके या समस्याओं की रिपोर्ट करके AirQualityAI को बेहतर बनाने में हमारी मदद करें।',
        'Write your feedback, suggestions, or bug reports here...': 'अपनी प्रतिक्रिया, सुझाव या बग रिपोर्ट यहां लिखें...',
        'Sent Successfully!': 'सफलतापूर्वक भेजा गया!',
        'How would you rate your experience?': 'आप अपने अनुभव का मूल्यांकन कैसे करेंगे?'
    }
}

for lang, updates in patches.items():
    if lang not in data:
        data[lang] = {}
    for k, v in updates.items():
        data[lang][k] = v

with open(filepath, 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print('Successfully patched translations!')
