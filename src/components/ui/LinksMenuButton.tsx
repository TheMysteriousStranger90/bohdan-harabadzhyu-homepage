import React from 'react';
import {
  Box,
  IconButton,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
} from '@chakra-ui/react';
import { FiBookOpen } from 'react-icons/fi';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';
import { HABR_ARTICLES_URL, SOCIAL_LINKS } from '@/lib/site';

const LinksMenuButton: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language];

  const itemProps = {
    as: 'a' as const,
    target: '_blank',
    rel: 'noopener noreferrer',
    py: 2,
    px: 3,
    lineHeight: '1.4',
    minH: '36px',
    display: 'flex',
    alignItems: 'center',
    bg: 'menu.bg',
    color: 'page.fg',
    _hover: { bg: 'menu.hover' },
    _focus: { bg: 'menu.hover', boxShadow: 'none' },
    _active: { bg: 'menu.hover' },
  };

  return (
    <Menu>
      <MenuButton
        as={IconButton}
        aria-label={t.ui.articlesMenu}
        icon={<FiBookOpen size={20} />}
        color="card.fg"
        backgroundColor="card.bg"
      />
      <MenuList p={1} minW="auto" bg="menu.bg" borderColor="menu.border">
        <MenuItem
          {...itemProps}
          href={SOCIAL_LINKS.devto}
        >
          <Box
            as="img" src="/devdotto.svg" alt=""
            borderRadius="md" border="1px solid" borderColor="menu.border"
            p={1} mr={2} width="30px" height="30px"
          />
          Dev.to
        </MenuItem>
        <MenuItem
          {...itemProps}
          href={SOCIAL_LINKS.medium}
        >
          <Box
            as="img" src="/medium.svg" alt=""
            borderRadius="md" border="1px solid" borderColor="menu.border"
            p={1} mr={2} width="30px" height="30px"
          />
          Medium
        </MenuItem>
        <MenuItem
          {...itemProps}
          href={HABR_ARTICLES_URL}
        >
          <Box
            as="img" src="/habr.svg" alt=""
            borderRadius="md" border="1px solid" borderColor="menu.border"
            p={1} mr={2} width="30px" height="30px"
          />
          Хабр
        </MenuItem>
      </MenuList>
    </Menu>
  );
};

export default LinksMenuButton;
