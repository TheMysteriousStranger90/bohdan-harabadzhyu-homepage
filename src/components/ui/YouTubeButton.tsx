import React from 'react';
import { IconButton } from '@chakra-ui/react';
import { FaYoutube } from 'react-icons/fa';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';
import { SOCIAL_LINKS } from '@/lib/site';

const YouTubeButton: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <IconButton
      as="a"
      aria-label={t.ui.youtube}
      href={SOCIAL_LINKS.youtube}
      target="_blank"
      rel="noopener noreferrer"
      icon={<FaYoutube size={20} />}
      color="card.fg"
      backgroundColor="card.bg"
    />
  );
};

export default YouTubeButton;