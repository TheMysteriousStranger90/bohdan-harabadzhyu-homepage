import React from 'react';
import { chakra, Flex, Grid, useColorModeValue } from '@chakra-ui/react';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';

interface Fact {
  label: string;
  values: readonly string[];
  /**
   * On wide screens start a new line at this value (the " · " separator stays at the end of the
   * previous line). Keeps long lists, such as the languages, to two lines instead of one tall column.
   */
  breakBefore?: number;
}

/**
 * Wide, low "in brief" strip: title on the left, four facts in one row.
 * Below `xl` it collapses into a title on top and a 2-column / 1-column grid, because the full
 * texts (especially the Russian ones) need about 1190px to sit in a single row.
 */
const QuickFactsCard: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].quickFacts;

  const backgroundColor = useColorModeValue('#1363d2', '#68217a');
  const textColor = useColorModeValue('#202023', '#f7fafc');

  const facts: Fact[] = [t.experience, t.employment, t.format, { ...t.languages, breakBefore: 2 }];

  return (
    <chakra.section
      aria-labelledby="quick-facts-title"
      boxShadow="lg"
      maxW="1280px"
      width="full"
      mx="auto"
      mt={12}
      px={{ base: 6, md: 10 }}
      py={{ base: 6, xl: 5 }}
      rounded="xs"
      bg={backgroundColor}
      color={textColor}
      textAlign="left"
      fontFamily="var(--font-lora)"
      transition="transform 0.2s"
      // Same lift as the other cards; 1.02 on this wide strip grows it by about as many pixels
      // as 1.05 does on a 600px card, and does not push it past the viewport edge.
      _hover={{ transform: 'scale(1.02)' }}
    >
      <Flex direction={{ base: 'column', xl: 'row' }} align={{ xl: 'center' }} gap={{ base: 4, xl: 8 }}>
        <chakra.h2 id="quick-facts-title" fontWeight="bold" fontSize={22} flexShrink={0}>
          {t.title}
        </chakra.h2>

        <Grid
          as="dl"
          m={0}
          flex="1"
          templateColumns={{ base: '1fr', sm: 'repeat(2, 1fr)', xl: 'auto auto auto 1fr' }}
          columnGap={{ base: 8, xl: 8 }}
          rowGap={4}
        >
          {facts.map(({ label, values, breakBefore }) => (
            <chakra.div key={label}>
              <chakra.dt fontSize="13px" letterSpacing="0.06em">
                {label}
              </chakra.dt>
              <chakra.dd fontSize="18px" fontWeight="bold" lineHeight="short" m={0}>
                {values.map((value, i) => {
                  const startsNewLine = i === breakBefore;
                  return (
                    <React.Fragment key={value}>
                      {i > 0 && ' · '}
                      <chakra.span
                        whiteSpace="nowrap"
                        display={startsNewLine ? { base: 'inline', xl: 'block' } : 'inline'}
                      >
                        {value}
                      </chakra.span>
                    </React.Fragment>
                  );
                })}
              </chakra.dd>
            </chakra.div>
          ))}
        </Grid>
      </Flex>
    </chakra.section>
  );
};

export default QuickFactsCard;
