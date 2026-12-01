import { extendTheme, type ThemeConfig } from '@chakra-ui/react';

const config: ThemeConfig = {
  initialColorMode: 'dark',
  useSystemColorMode: true,
};

// The site palette. The values are final (see CLAUDE.md): refactors must keep them exactly.
const INK = '#202023'; // dark text / dark page background
const PAPER = '#f7fafc'; // light text
const BLUE = '#1363d2'; // cards and buttons, light theme
const PURPLE = '#68217a'; // cards and buttons, dark theme
const LIGHT_BG = '#ebf3fc';
const LIGHT_PANEL = '#d1e7f8';

/**
 * Semantic color tokens: components write `bg="card.bg"` instead of repeating
 * `useColorModeValue('#1363d2', '#68217a')`. They compile to CSS variables switched by the
 * color-mode class that ColorModeScript sets before the first paint, so the prerendered HTML
 * already has the right colors for a visitor's stored theme.
 */
const semanticTokens = {
  colors: {
    page: {
      bg: { default: LIGHT_BG, _dark: INK },
      bgEnd: { default: LIGHT_PANEL, _dark: '#2c2c2e' }, // right end of the page gradient
      fg: { default: INK, _dark: PAPER },
    },
    // Colored cards (info cards, quick facts, poem / track) and the round buttons
    card: {
      bg: { default: BLUE, _dark: PURPLE },
      fg: { default: INK, _dark: PAPER },
      linkHover: { default: PAPER, _dark: INK },
      buttonHover: { default: LIGHT_BG, _dark: INK },
      scroll: { default: 'rgba(32, 32, 35, 0.45)', _dark: 'rgba(247, 250, 252, 0.45)' },
    },
    // /arts sidebar, its mobile top bar and drawer
    panel: {
      bg: { default: LIGHT_PANEL, _dark: '#1a1a1e' },
      border: { default: '#93c5fd', _dark: '#2a2a2e' },
      fg: { default: INK, _dark: PAPER },
      muted: { default: '#4b5563', _dark: '#9ca3af' },
      accent: { default: BLUE, _dark: '#c084fc' },
      accentBg: { default: 'rgba(19,99,210,0.12)', _dark: 'rgba(192,132,252,0.08)' },
      hoverBg: { default: 'rgba(19,99,210,0.06)', _dark: 'rgba(255,255,255,0.05)' },
    },
    menu: {
      bg: { default: LIGHT_BG, _dark: '#2c2c2e' },
      hover: { default: '#b6d6fe', _dark: '#4a2060' },
      border: { default: '#e2e8f0', _dark: '#4a5568' },
    },
    player: {
      button: { default: INK, _dark: 'rgba(255, 255, 255, 0.92)' },
      buttonHover: { default: '#33333a', _dark: '#ffffff' },
      track: { default: 'rgba(32, 32, 35, 0.25)', _dark: 'rgba(0, 0, 0, 0.25)' },
      fill: { default: INK, _dark: 'rgba(255, 255, 255, 0.95)' },
    },
    photo: {
      border: { default: '#0d47a1', _dark: '#222224' },
    },
  },
  shadows: {
    photo: { default: '0 4px 6px rgba(0, 0, 0, 0.1)', _dark: '0 4px 6px rgba(0, 0, 0, 0.6)' },
  },
};

// Static resets (box-sizing, margins, overflow-x) and reduced motion live in globals.css.
const styles = {
  global: {
    body: { bg: 'page.bg' },
  },
};

// --font-lora is declared on :root in _app.tsx
const fonts = {
  body: 'var(--font-lora), serif',
  heading: 'var(--font-lora), serif',
};

const theme = extendTheme({ config, semanticTokens, styles, fonts });

export default theme;
