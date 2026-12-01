import React from 'react';
import { IconButton, useColorMode } from '@chakra-ui/react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';

const ThemeToggleButton: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { colorMode, toggleColorMode } = useColorMode();

  return (
    <IconButton
      aria-label={t.ui.toggleTheme}
      icon={colorMode === 'light' ? <FaMoon /> : <FaSun />}
      onClick={toggleColorMode}
      color="card.fg"
      backgroundColor="card.bg"
    />
  );
};

export default ThemeToggleButton;
