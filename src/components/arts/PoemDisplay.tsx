import React from 'react';
import {Box, chakra, Flex} from '@chakra-ui/react';
import {useLanguage} from '@/context/LanguageContext';
import translations from '@/data/translations';
import type {Poem} from './ArtsSidebar';

interface PoemDisplayProps {
  poem: Poem;
}

const SECTION_HEADING_RE = /^(I{1,3}V?|VI{0,3}|IX|X{0,3})\./;

const PoemDisplay: React.FC<PoemDisplayProps> = ({poem}) => {
  const {language} = useLanguage();
  const t = translations[language];

  return (
    <Flex
      flex="1"
      align="flex-start"
      justify="center"
      p={{base: 4, md: 10}}
      overflowY="auto"
      pt={{base: 6, md: 10}}
    >
      <Box
        boxShadow="lg"
        maxW="600px"
        w="full"
        rounded="xs"
        p={{base: 5, md: 10}}
        bg="card.bg"
        transition="transform 0.2s, box-shadow 0.2s"
        _hover={{transform: 'translateY(-4px)', boxShadow: '2xl'}}
        textAlign="center"
      >
        <chakra.p
          fontWeight="bold"
          fontSize={{base: 18, md: 22}}
          color="card.fg"
          mb={6}
        >
          {poem.title}
        </chakra.p>

        {/* Stanzas */}
        {poem.stanzas.map((stanza, idx) => {
          const lines = stanza.split('\n');
          const firstLine = lines[0].trim();
          const hasHeading = SECTION_HEADING_RE.test(firstLine);

          return (
            <Box key={idx} mt={idx === 0 ? 0 : 5}>
              {hasHeading ? (
                <>
                  <chakra.p
                    fontWeight="bold"
                    fontSize={{ base: 'sm', md: 'md' }}
                    color="card.fg"
                    mb={2}
                    letterSpacing="wide"
                    opacity={0.75}
                  >
                    {firstLine}
                  </chakra.p>
                  <chakra.p
                    fontSize={{ base: '15px', md: '18px' }}
                    color="card.fg"
                    whiteSpace="pre-line"
                    lineHeight="tall"
                  >
                    {lines.slice(1).join('\n')}
                  </chakra.p>
                </>
              ) : (
                <chakra.p
                  fontSize={{ base: '15px', md: '18px' }}
                  color="card.fg"
                  whiteSpace="pre-line"
                  lineHeight="tall"
                >
                  {stanza}
                </chakra.p>
              )}
            </Box>
          );
        })}

        {/* Link to original — same style as project links in InfoCard */}
        <chakra.p fontSize="14px" color="card.fg" mt={8} opacity={0.7}>
          <chakra.a
            href={poem.url}
            target="_blank"
            rel="noopener noreferrer"
            _hover={{color: 'card.linkHover'}}
          >
            {t.arts.readOn} ↗
          </chakra.a>
        </chakra.p>
      </Box>
    </Flex>
  );
};

export default PoemDisplay;
