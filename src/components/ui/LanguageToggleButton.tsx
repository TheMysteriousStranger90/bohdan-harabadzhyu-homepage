import React from 'react';
import { Button, useColorModeValue } from '@chakra-ui/react';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';

const LanguageToggleButton: React.FC = () => {
  const { language, toggleLanguage } = useLanguage();
  const buttonBackground = useColorModeValue('#1363d2', '#68217a');
  const buttonColor = useColorModeValue('#202023', '#f7fafc');
  // The button shows the language it switches TO; its accessible name starts with that same text
  const target = language === 'en' ? 'ru' : 'en';

  return (
    <Button
      aria-label={translations[language].ui.switchLanguage}
      onClick={toggleLanguage}
      color={buttonColor}
      backgroundColor={buttonBackground}
      fontFamily="var(--font-lora)"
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
