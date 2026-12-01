import React, { createContext, useContext, useEffect, useState } from 'react';

export type Language = 'en' | 'ru';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  toggleLanguage: () => {},
});

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');
  const toggleLanguage = () => setLanguage(prev => (prev === 'en' ? 'ru' : 'en'));

  // Keep <html lang> (set to "en" in _document) in sync, so screen readers and the browser
  // (hyphenation, spell-check, translation prompts) treat the Russian text as Russian.
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
