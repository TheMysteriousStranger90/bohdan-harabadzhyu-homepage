import React from 'react';
import { IconButton, useColorMode, useColorModeValue } from '@chakra-ui/react';
import { FaMoon, FaSun } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';

const ThemeToggleButton: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const { colorMode, toggleColorMode } = useColorMode();
  const buttonBackground = useColorModeValue('#1363d2', '#68217a');
  const buttonColor = useColorModeValue('#202023', '#f7fafc');

  return (
    <IconButton
      aria-label={t.ui.toggleTheme}
      icon={colorMode === 'light' ? <FaMoon /> : <FaSun />}
      onClick={toggleColorMode}
      color={buttonColor}
      backgroundColor={buttonBackground}
    />
  );
};

export default ThemeToggleButton;
