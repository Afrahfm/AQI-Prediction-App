import { createContext, useState, useCallback, useEffect, useRef } from 'react';
import type { ReactNode } from 'react';


export const LANGUAGES = [
  { code: 'en-IN', name: '🇬🇧 English' },
  { code: 'ta-IN', name: '🇮🇳 தமிழ்' },
  { code: 'te-IN', name: '🇮🇳 తెలుగు' },
  { code: 'ml-IN', name: '🇮🇳 മലയാളം' },
  { code: 'hi-IN', name: '🇮🇳 हिन्दी' },
];

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  translate: (text: string) => Promise<string>;
}

export const LanguageContext = createContext<LanguageContextType>({
  language: 'en-IN',
  setLanguage: () => {},
  translate: async (text) => text,
});

import { Snackbar, Alert } from '@mui/material';

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en-IN';
  });
  const [errorMsg, setErrorMsg] = useState('');
  
  const [cache, setCache] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('translation_cache_v5');
    if (saved) {
      try { 
        const parsed = JSON.parse(saved);
        // Clean up any poisoned cache entries (placeholders or English fallbacks)
        const cleaned: Record<string, string> = {};
        for (const [key, value] of Object.entries(parsed)) {
          const originalText = key.substring(6); // e.g. "ml-IN:Logout" -> "Logout"
          const langCode = key.substring(0, 5);
          
          if (typeof value === 'string' && value.match(/^\[.*?\]\s/)) {
            // skip poisoned cache with placeholders
          } else if (typeof value === 'string' && value.includes('???')) {
            // skip poisoned cache with bad encoding
          } else if (langCode !== 'en-IN' && value === originalText) {
            // skip English fallbacks cached incorrectly
          } else {
            cleaned[key] = value as string;
          }
        }
        return cleaned;
      } catch (e) { return {}; }
    }
    return {};
  });

  // Save language preference
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const activeRequests = useRef(0);
  const lastRequestTime = useRef(0);
  const MAX_CONCURRENT = 50;
  const MIN_DELAY_MS = 0;

  const translate = useCallback(async (text: string) => {
    if (!text || language === 'en-IN') return text;
    
    const cacheKey = `${language}:${text}`;
    if (cache[cacheKey]) return cache[cacheKey];

    // Simple queue using Promises to respect rate limits
    while (activeRequests.current >= MAX_CONCURRENT) {
      await new Promise(resolve => setTimeout(resolve, 50));
    }
    
    activeRequests.current += 1;

    // Ensure we don't hit the API too fast (rate limiting)
    const now = Date.now();
    const timeSinceLast = now - lastRequestTime.current;
    if (timeSinceLast < MIN_DELAY_MS) {
      await new Promise(resolve => setTimeout(resolve, MIN_DELAY_MS - timeSinceLast));
    }
    lastRequestTime.current = Date.now();

    try {
      const url = `http://localhost:8000/api/translate`;
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, target_lang: language })
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      const translated = data.translated_text;
      
      // Only cache if it actually translated, or if the target is English
      if (language === 'en-IN' || translated !== text) {
        setCache(prev => {
          const newCache = { ...prev, [cacheKey]: translated };
          localStorage.setItem('translation_cache_v5', JSON.stringify(newCache));
          return newCache;
        });
      }
      
      return translated;
    } catch (error) {
      console.error('Translation error:', error);
      setErrorMsg('Translation service unavailable. Falling back to English.');
      return text; // Silently fallback to original text
    } finally {
      activeRequests.current -= 1;
    }
  }, [language, cache]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translate }}>
      {children}
      <Snackbar 
        open={!!errorMsg} 
        autoHideDuration={4000} 
        onClose={() => setErrorMsg('')}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="warning" onClose={() => setErrorMsg('')} sx={{ width: '100%' }}>
          {errorMsg}
        </Alert>
      </Snackbar>
    </LanguageContext.Provider>
  );
};
