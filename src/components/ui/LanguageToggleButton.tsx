import React from 'react';
import { Button } from '@chakra-ui/react';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';

const LanguageToggleButton: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  // The button shows the language it switches TO; its accessible name starts with that same text
  const target = language === 'en' ? 'ru' : 'en';

  return (
    <Button
      aria-label={translations[language].ui.switchLanguage}
      onClick={toggleLanguage}
      color="card.fg"
      backgroundColor="card.bg"
      fontWeight="bold"
      fontSize="sm"
      minW="2.5rem"
      h="2.5rem"
      px={2}
    >
      <span lang={target}>{target.toUpperCase()}</span>
    </Button>
  );
};

export default LanguageToggleButton;
