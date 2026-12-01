import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Language } from '@/data/translations';

export type { Language };

const STORAGE_KEY = 'language';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  toggleLanguage: () => {},
});

const isLanguage = (value: unknown): value is Language => value === 'en' || value === 'ru';

/** The visitor's saved choice, else their browser language (Russian → ru, anything else → en). */
const detectLanguage = (): Language => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    /* storage unavailable (private mode, blocked cookies) */
  }
  return navigator.language?.toLowerCase().startsWith('ru') ? 'ru' : 'en';
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // The HTML is prerendered in English; the detected language is applied after hydration,
  // so server and client render the same markup first.
  const [language, setLanguage] = useState<Language>('en');

  useEffect(() => {
    setLanguage(detectLanguage());
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguage(prev => {
      const next = prev === 'en' ? 'ru' : 'en';
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage unavailable: the choice lasts for this page view */
      }
      return next;
    });
  }, []);

  // Keep <html lang> (set to "en" in _document) in sync, so screen readers and the browser
  // (hyphenation, spell-check, translation prompts) treat the Russian text as Russian.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = useMemo(() => ({ language, toggleLanguage }), [language, toggleLanguage]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export const useLanguage = () => useContext(LanguageContext);
