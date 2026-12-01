import { Lora } from 'next/font/google';

// Only the regular (400) face is loaded on purpose: bold / semibold text is rendered by the
// browser's synthesized bold, which is the look the author prefers (see CLAUDE.md). Loading the
// 600 / 700 faces would switch headings to Lora's real bold glyphs and change their appearance.
// _app.tsx exposes the font as the --font-lora CSS variable, used by the theme for body and headings.
export const lora = Lora({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  weight: ['400'],
  display: 'swap',
});
