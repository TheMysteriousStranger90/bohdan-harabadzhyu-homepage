import React from 'react';
import { IconButton, useColorModeValue } from '@chakra-ui/react';
import { FaYoutube } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';

const YouTubeButton: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const buttonBackground = useColorModeValue('#1363d2', '#68217a');
  const buttonColor = useColorModeValue('#202023', '#f7fafc');

  return (
    <IconButton
      as="a"
      aria-label={t.ui.youtube}
      href="https://www.youtube.com/@TheMysteriousStranger90"
      target="_blank"
      rel="noopener noreferrer"
      icon={<FaYoutube size={20} />}
      color={buttonColor}
      backgroundColor={buttonBackground}
    />
  );
};

export default YouTubeButton;