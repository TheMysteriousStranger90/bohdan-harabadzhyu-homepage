import { Lora } from 'next/font/google';

// Lora is a variable font: without `weight` the whole 400–700 axis is loaded, so the bold / semibold
// text used across the site gets real glyphs instead of browser-synthesized faux bold.
export const lora = Lora({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  variable: '--font-lora',
  display: 'swap',
});
