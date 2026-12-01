import React from 'react';
import { type AppProps } from 'next/app';
import { ChakraProvider } from '@chakra-ui/react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import theme from '@/theme';
import '@/styles/globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { lora } from '@/lib/fonts';

// reducedMotion="user": with the OS "reduce motion" setting on, framer-motion (and the Chakra
// Drawer / Collapse / Menu built on it) skips transform animations. CSS transitions are
// handled in globals.css.
const App: React.FC<AppProps> = ({ Component, pageProps }) => (
  <ChakraProvider theme={theme}>
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <main className={lora.variable}>
          <Component {...pageProps} />
        </main>
        <Analytics />
        <SpeedInsights />
      </LanguageProvider>
    </MotionConfig>
  </ChakraProvider>
);

export default App;
