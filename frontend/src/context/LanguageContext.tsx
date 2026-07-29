import { createContext, useState, useCallback, useEffect } from 'react';
import type { ReactNode } from 'react';
import api from '../services/api';

export const LANGUAGES = [
  { code: 'en-IN', name: 'English' },
  { code: 'hi-IN', name: 'Hindi' },
  { code: 'bn-IN', name: 'Bengali' },
  { code: 'mr-IN', name: 'Marathi' },
  { code: 'te-IN', name: 'Telugu' },
  { code: 'ta-IN', name: 'Tamil' },
  { code: 'gu-IN', name: 'Gujarati' },
  { code: 'ur-IN', name: 'Urdu' },
  { code: 'kn-IN', name: 'Kannada' },
  { code: 'or-IN', name: 'Odia' },
  { code: 'ml-IN', name: 'Malayalam' },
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

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en-IN';
  });
  
  const [cache, setCache] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('translation_cache');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return {}; }
    }
    return {};
  });

  // Save language preference
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const translate = useCallback(async (text: string) => {
    if (!text || language === 'en-IN') return text;
    
    const cacheKey = `${language}:${text}`;
    if (cache[cacheKey]) return cache[cacheKey];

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
      
      setCache(prev => {
        const newCache = { ...prev, [cacheKey]: translated };
        localStorage.setItem('translation_cache', JSON.stringify(newCache));
        return newCache;
      });
      
      return translated;
    } catch (error) {
      console.error('Translation error:', error);
      return text; // Silently fallback to original text instead of annoying alerts
    }
  }, [language, cache]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translate }}>
      {children}
    </LanguageContext.Provider>
  );
};
