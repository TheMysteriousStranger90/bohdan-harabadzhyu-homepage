import React from 'react';
import {
  Box,
  chakra,
  Flex,
  Icon,
  SimpleGrid,
  Stack,
  useColorModeValue,
} from '@chakra-ui/react';
import { FiCode, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { FaTelegram } from 'react-icons/fa';
import Footer from '@/components/layout/Footer';
import ProfileSection from '@/components/sections/ProfileSection';
import InfoCard from '@/components/sections/InfoCard';
import QuickFactsCard from '@/components/sections/QuickFactsCard';
import ContactIcon from '@/components/ui/ContactIcon';
import ThemeToggleButton from '@/components/ui/ThemeToggleButton';
import LanguageToggleButton from '@/components/ui/LanguageToggleButton';
import LinksMenuButton from '@/components/ui/LinksMenuButton';
import YouTubeButton from '@/components/ui/YouTubeButton';
import { MY_PROJECTS } from '@/data/myInformation';
import type { InfoItem } from '@/data/myInformation';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useState, useEffect } from 'react';
import profilePhoto from '../../../public/Photo.jpg';

const NAMES = ['Bohdan Harabadzhyu', 'Bogdan Garabagiu'];

const HeroSection: React.FC = () => {
  const [nameIndex, setNameIndex] = useState(0);
  // With "reduce motion" on, the name still alternates, but swaps without the blur fade
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const interval = setInterval(() => {
      setNameIndex(prev => (prev + 1) % NAMES.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const { language } = useLanguage();
  const t = translations[language];

  const textColor = useColorModeValue('#202023', '#f7fafc');
  const iconColor = useColorModeValue('#1363d2', '#68217a');
  const gradientBackground = useColorModeValue(
    'linear(to-r, #ebf3fc, #d1e7f8)',
    'linear(to-r, #202023, #2c2c2e)',
  );

  const infoItems: InfoItem[] = [
    { index: 1, title: t.infoTitles.aboutMe, content: t.infoContent.aboutMe, logo: '/smile.svg' },
    { index: 2, title: t.infoTitles.education, content: t.infoContent.education, logo: '/book.svg' },
    { index: 3, title: t.infoTitles.skills, content: t.infoContent.skills, logo: '/cpu.svg' },
    { index: 4, title: t.infoTitles.personalProjects, content: MY_PROJECTS, logo: '/terminal.svg' },
  ];

  return (
    <Flex
      textAlign="center"
      pt={10}
      justifyContent="center"
      direction="column"
      width="full"
      bgGradient={gradientBackground}
      minH="100vh"
      p={5}
    >
      <Box position="absolute" top={2} right={2}>
        <Stack direction="row" spacing={4}>
          <ThemeToggleButton />
          <LanguageToggleButton />
          <YouTubeButton />
          <LinksMenuButton />
        </Stack>
      </Box>

      <Box width={{ base: 'full', sm: 'lg', lg: 'xl' }} margin="auto">
        <ProfileSection photo={profilePhoto} />

        {/* The page's only h1: the name (alternating spellings) and the role */}
        <chakra.h1
          fontFamily="var(--font-lora)"
          fontWeight="bold"
          fontSize={25}
          color={textColor}
          textAlign="center"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={nameIndex}
              initial={reduceMotion ? false : { opacity: 0, filter: 'blur(8px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={reduceMotion ? undefined : { opacity: 0, filter: 'blur(8px)' }}
              transition={{ duration: reduceMotion ? 0 : 0.5 }}
              style={{ display: 'inline-flex', alignItems: 'center' }}
            >
              {NAMES[nameIndex]}
            </motion.span>
          </AnimatePresence>
          {' | '}{t.heroSubtitle}
        </chakra.h1>

        <Box py={6}>
          <chakra.h2 fontSize={22} fontFamily="var(--font-lora)" fontWeight={600} color={textColor}>
            {t.reachMe}
          </chakra.h2>
          {/* Contacts are a list of links, kept outside the heading (a heading may only hold text) */}
          <Stack
            as="ul"
            aria-label={t.ui.contacts}
            listStyleType="none"
            m={0}
            p={0}
            alignItems="center"
            mt={2}
            spacing={2}
            justifyContent="center"
            direction="row"
            width="full"
          >
            <li>
              <ContactIcon
                label="Email"
                link="mailto:bohdan_harabadzhyu@outlook.com"
                icon={<FiMail size={32} />}
              />
            </li>
            <li>
              <ContactIcon
                label="Telegram"
                link="https://t.me/TheMysteriousStranger90"
                icon={<FaTelegram size={32} />}
              />
            </li>
            <li>
              <ContactIcon
                label="GitHub"
                link="https://github.com/TheMysteriousStranger90"
                icon={<FiGithub size={32} />}
              />
            </li>
            <li>
              <ContactIcon
                label="LinkedIn"
                link="https://www.linkedin.com/in/bohdan-h-47a24b319/"
                icon={<FiLinkedin size={32} />}
              />
            </li>
          </Stack>
        </Box>

        <chakra.h2
          margin="auto"
          width="70%"
          fontFamily="var(--font-lora)"
          fontWeight="medium"
          color={textColor}
        >
          {t.factsAboutMe}
        </chakra.h2>
      </Box>

      <QuickFactsCard />

      <SimpleGrid columns={{ base: 1, xl: 2 }} spacing="20" mt={16} mx="auto">
        {infoItems.map((cardInfo) => (
          <InfoCard key={cardInfo.index} {...cardInfo} />
        ))}
      </SimpleGrid>

      <Box>
        {/* Decorative "</>" mark. The old hand-made SVG showed the same shape in the top half of a
            24px box, hence the margin tweaks that keep it exactly where it was. */}
        <Icon as={FiCode} aria-hidden="true" boxSize={6} mt="26px" color={iconColor} />
      </Box>

      <Footer />
    </Flex>
  );
};

export default HeroSection;
