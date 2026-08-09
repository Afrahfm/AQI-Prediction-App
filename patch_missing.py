import json

filepath = 'c:/Users/afrah/OneDrive/Desktop/AQI Prediction App/backend/data/translations_cache.json'
with open(filepath, 'r', encoding='utf-8') as f:
    data = json.load(f)

patches = {
    'ml-IN': {
        "Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.": "വായുവിന്റെ നിലവാരം സ്വീകാര്യമാണ്. എന്നിരുന്നാലും, വായു മലിനീകരണത്തോട് അസാധാരണമായി സെൻസിറ്റീവ് ആയ ചിലർക്ക് അപകടസാധ്യതയുണ്ടാകാം.",
        "Moderate": "മിതമായ",
        "Satisfactory": "തൃപ്തികരമായ",
        "Good": "നല്ലത്",
        "Mask Required": "മാസ്ക് നിർബന്ധമാണ്",
        "Mask Optional": "മാസ്ക് ഐച്ഛികം",
        "Reduce Exercise": "വ്യായാമം കുറയ്ക്കുക",
        "Stay Hydrated": "വെള്ളം കുടിക്കുക",
        "Close Windows": "ജനാലകൾ അടയ്ക്കുക",
        "HOME": "വീട്",
        "WORK": "ജോലിസ്ഥലം"
    },
    'ta-IN': {
        "Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.": "காற்றின் தரம் ஏற்றுக்கொள்ளத்தக்கது. இருப்பினும், காற்று மாசுபாட்டிற்கு அசாதாரணமாக உணர்திறன் கொண்ட சிலருக்கு ஆபத்து இருக்கலாம்.",
        "Moderate": "மிதமான",
        "Satisfactory": "திருப்திகரமான",
        "Good": "நல்ல",
        "Mask Required": "முகக்கவசம் கட்டாயம்",
        "Mask Optional": "முகக்கவசம் விருப்பம்",
        "Reduce Exercise": "உடற்பயிற்சியைக் குறைக்கவும்",
        "Stay Hydrated": "நீரேற்றத்துடன் இருங்கள்",
        "Close Windows": "சன்னல்களை மூடவும்",
        "HOME": "வீடு",
        "WORK": "பணிநிலையம்"
    },
    'te-IN': {
        "Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.": "గాలి నాణ్యత ఆమోదయోగ్యమైనది. అయినప్పటికీ, గాలి కాలుష్యానికి అసాధారణంగా సున్నితంగా ఉండే కొందరికి ప్రమాదం ఉండవచ్చు.",
        "Moderate": "మితమైన",
        "Satisfactory": "సంతృప్తికరమైన",
        "Good": "మంచిది",
        "Mask Required": "మాస్క్ తప్పనిసరి",
        "Mask Optional": "మాస్క్ ఐచ్ఛికం",
        "Reduce Exercise": "వ్యాయామం తగ్గించండి",
        "Stay Hydrated": "హైడ్రేటెడ్‌గా ఉండండి",
        "Close Windows": "కిటికీలు మూసివేయండి",
        "HOME": "ఇల్లు",
        "WORK": "పనిస్థలం"
    },
    'hi-IN': {
        "Air quality is acceptable. However, there may be a risk for some people, particularly those who are unusually sensitive to air pollution.": "वायु गुणवत्ता स्वीकार्य है। हालांकि, वायु प्रदूषण के प्रति असामान्य रूप से संवेदनशील कुछ लोगों के लिए जोखिम हो सकता है।",
        "Moderate": "मध्यम",
        "Satisfactory": "संतोषजनक",
        "Good": "अच्छा",
        "Mask Required": "मास्क अनिवार्य",
        "Mask Optional": "मास्क वैकल्पिक",
        "Reduce Exercise": "व्यायाम कम करें",
        "Stay Hydrated": "हाइड्रेटेड रहें",
        "Close Windows": "खिड़कियाँ बंद करें",
        "HOME": "घर",
        "WORK": "कार्यस्थल"
    }
}

for lang, updates in patches.items():
    if lang not in data:
        data[lang] = {}
    for k, v in updates.items():
        data[lang][k] = v

with open(filepath, 'w', encoding='utf-8') as f:
    json.dump(data, f, ensure_ascii=False, indent=2)

print('Successfully patched remaining missing translations!')
