import React, { createContext, useContext, useState, useEffect } from 'react';
import en from '../locales/en.json';
import ptBR from '../locales/pt-BR.json';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (path: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, any> = {
  en,
  'pt-BR': ptBR,
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('borogodo_lang');
    return saved || 'pt-BR'; // Default to pt-BR as requested
  });

  useEffect(() => {
    localStorage.setItem('borogodo_lang', language);
  }, [language]);

  const t = (path: string): string => {
    const keys = path.split('.');
    let current = translations[language] || translations['en'];
    
    for (const key of keys) {
      if (current[key] === undefined) {
        // Fallback to English
        let fallback = translations['en'];
        for (const fKey of keys) {
          if (fallback[fKey] === undefined) return path;
          fallback = fallback[fKey];
        }
        return typeof fallback === 'string' ? fallback : path;
      }
      current = current[key];
    }
    
    return typeof current === 'string' ? current : path;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }
  return context;
};
