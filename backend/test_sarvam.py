import requests

api_key = "sk_w4d62p3u_CxRvFMBbH5Glh0NzWEveSkQZ"
url = "https://api.sarvam.ai/translate"

headers = {
    "api-subscription-key": api_key,
    "Content-Type": "application/json"
}

payload = {
    "input": "Hello, how are you?",
    "source_language_code": "en-IN",
    "target_language_code": "hi-IN",
    "speaker_gender": "Male",
    "mode": "formal",
    "model": "sarvam-translate:v1"
}

response = requests.post(url, json=payload, headers=headers)
print(response.status_code)
print(response.text)
