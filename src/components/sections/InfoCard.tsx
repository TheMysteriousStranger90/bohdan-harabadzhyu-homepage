import React from 'react';
import { chakra, Flex, Image, useColorModeValue } from '@chakra-ui/react';
import type { InfoItem, Project } from '@/data/myInformation';

const InfoCard: React.FC<InfoItem> = ({ title, content, logo }) => {
  const backgroundColor = useColorModeValue('#1363d2', '#68217a');
  const textColor = useColorModeValue('#202023', '#f7fafc');
  const linkHoverColor = useColorModeValue('#f7fafc', '#202023');
  const iconFilter = useColorModeValue('none', 'invert(1)');
  const scrollThumb = useColorModeValue('rgba(32, 32, 35, 0.45)', 'rgba(247, 250, 252, 0.45)');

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
      bg={backgroundColor}
      transition="transform 0.2s"
      _hover={{ transform: 'scale(1.05)' }}
    >
      <Flex direction="column" textAlign="left" justifyContent="flex-start" gap={4} flex="1">
        <chakra.p fontFamily="var(--font-lora)" fontWeight="bold" fontSize={22} color={textColor}>
          {title}
        </chakra.p>

        {Array.isArray(content) ? (
          <chakra.p
            fontFamily="var(--font-lora)"
            fontWeight="normal"
            fontSize="20px"
            color={textColor}
            maxHeight="160px"
            overflowY="auto"
            pr={3}
            // A thin, visible scrollbar: the list is longer than the box, and a hidden scrollbar
            // gives no hint that there is more to see.
            sx={{
              scrollbarWidth: 'thin',
              scrollbarColor: `${scrollThumb} transparent`,
              '&::-webkit-scrollbar': { width: '6px' },
              '&::-webkit-scrollbar-track': { background: 'transparent' },
              '&::-webkit-scrollbar-thumb': { background: scrollThumb, borderRadius: '3px' },
            }}
          >
            {(content as Project[]).map((project, idx) => (
              <chakra.span key={project.name}>
                <chakra.a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  _hover={{ color: linkHoverColor }}
                >
                  {project.name}
                </chakra.a>
                {idx < (content as Project[]).length - 1 && ', '}
              </chakra.span>
            ))}
          </chakra.p>
        ) : (
          <chakra.p fontFamily="var(--font-lora)" fontWeight="normal" fontSize="20px" color={textColor}>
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
        sx={{ filter: iconFilter }}
      />
    </Flex>
  );
};

export default InfoCard;
