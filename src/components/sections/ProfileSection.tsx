import React from 'react';
import { Box, Flex, useColorModeValue } from '@chakra-ui/react';
import type { StaticImageData } from 'next/image';
import NextLink from 'next/link';
import SubSection from '@/components/layout/SubSection';
import ChakraNextImage from '@/components/ui/ChakraNextImage';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';

interface ProfileSectionProps {
  /** Statically imported, so next/image knows its size and serves a resized AVIF/WebP. */
  photo: StaticImageData;
}

const ProfileSection: React.FC<ProfileSectionProps> = ({ photo }) => {
  const { language } = useLanguage();
  const t = translations[language];
  const borderColor = useColorModeValue('#0d47a1', '#222224');
  const boxShadow = useColorModeValue(
    '0 4px 6px rgba(0, 0, 0, 0.1)',
    '0 4px 6px rgba(0, 0, 0, 0.6)',
  );
  const borderStyle = '0.5px solid ' + borderColor;

  return (
    <SubSection id="profile">
      <Flex align="center" justify="center" wrap="wrap" pt={2}>
        <Box display="block" minW="210px" h="100%" px={2} py={2}>
          <NextLink href="/arts">
            {/* Keeps the photo's own proportions: the oval shape is intended */}
            <ChakraNextImage
              w="100%"
              maxW="225px"
              h="auto"
              src={photo}
              sizes="225px"
              priority
              borderRadius="full"
              // The photo is the only content of the link, so its alt names the destination
              alt={t.ui.profilePhotoLink}
              border={borderStyle}
              boxShadow={boxShadow}
              transition="transform 0.2s, box-shadow 0.2s"
              cursor="pointer"
              _hover={{
                transform: 'scale(1.05)',
                boxShadow: '0 8px 12px rgba(0, 0, 0, 0.2)',
              }}
            />
          </NextLink>
        </Box>
      </Flex>
    </SubSection>
  );
};

export default ProfileSection;
