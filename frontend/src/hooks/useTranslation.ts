import { useState, useEffect, useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

export const useTranslation = (text: string) => {
  const { language, translate } = useContext(LanguageContext);
  const [translatedText, setTranslatedText] = useState(text);

  useEffect(() => {
    let isMounted = true;
    
    if (language === 'en-IN' || !text) {
      setTranslatedText(text);
      return;
    }

    translate(text).then((res) => {
      if (isMounted) {
        setTranslatedText(res);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [text, language, translate]);

  return translatedText;
};
