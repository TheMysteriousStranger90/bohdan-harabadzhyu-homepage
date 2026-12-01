import React, { useEffect, useState } from 'react';
import { Flex, Text } from '@chakra-ui/react';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';

// The page is prerendered, so `new Date()` during render would freeze the year at build time
// (and mismatch on hydration after New Year). Start from the build year, then update on the client.
const BUILD_YEAR = Number(process.env.NEXT_PUBLIC_BUILD_YEAR) || new Date().getFullYear();

const Footer: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];
  const [year, setYear] = useState(BUILD_YEAR);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <Flex align="center" justify="center" width="100%" pb={5}>
      <Text align="center">
        &copy; {year} Bohdan Harabadzhyu. {t.footerRights}
      </Text>
    </Flex>
  );
};

export default Footer;
