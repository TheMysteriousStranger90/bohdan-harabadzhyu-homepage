import React from 'react';
import { chakra, Flex, Image } from '@chakra-ui/react';
import type { InfoItem, Project } from '@/data/myInformation';

const InfoCard: React.FC<InfoItem> = ({ title, content, logo }) => {

  return (
    <Flex
      boxShadow="lg"
      maxW="600px"
      direction={{ base: 'column', md: 'row' }}
      width="full"
      rounded="xs"
      p={10}
      justifyContent="space-between"
      position="relative"
      bg="card.bg"
      transition="transform 0.2s"
      _hover={{ transform: 'scale(1.05)' }}
    >
      <Flex direction="column" textAlign="left" justifyContent="flex-start" gap={4} flex="1">
        <chakra.p fontWeight="bold" fontSize={22} color="card.fg">
          {title}
        </chakra.p>

        {Array.isArray(content) ? (
          <chakra.p
            fontWeight="normal"
            fontSize="20px"
            color="card.fg"
            maxHeight="160px"
            overflowY="auto"
            pr={3}
            // A thin, visible scrollbar: the list is longer than the box, and a hidden scrollbar
            // gives no hint that there is more to see.
            sx={{
              scrollbarWidth: 'thin',
              scrollbarColor: 'var(--chakra-colors-card-scroll) transparent',
              '&::-webkit-scrollbar': { width: '6px' },
              '&::-webkit-scrollbar-track': { background: 'transparent' },
              '&::-webkit-scrollbar-thumb': { background: 'card.scroll', borderRadius: '3px' },
            }}
          >
            {(content as Project[]).map((project, idx) => (
              <chakra.span key={project.name}>
                <chakra.a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  _hover={{ color: 'card.linkHover' }}
                >
                  {project.name}
                </chakra.a>
                {idx < (content as Project[]).length - 1 && ', '}
              </chakra.span>
            ))}
          </chakra.p>
        ) : (
          <chakra.p fontWeight="normal" fontSize="20px" color="card.fg">
            {content}
          </chakra.p>
        )}
      </Flex>

      {/* Decorative icon (the card title says what it is about) */}
      <Image
        src={logo}
        alt=""
        boxSize="120px"
        borderRadius="full"
        objectFit="cover"
        flexShrink={0}
        alignSelf="center"
        m={{ base: '20px 0 0 0', md: '0 0 0 50px' }}
        // the black line icons turn white on the dark-theme cards
        sx={{ filter: 'none', _dark: { filter: 'invert(1)' } }}
      />
    </Flex>
  );
};

export default InfoCard;
