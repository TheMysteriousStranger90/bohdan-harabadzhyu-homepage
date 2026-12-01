import React from 'react';
import { type AppProps } from 'next/app';
import Head from 'next/head';
import { ChakraProvider } from '@chakra-ui/react';
import { Global } from '@emotion/react';
import { MotionConfig } from 'framer-motion';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import theme from '@/theme';
import '@/styles/globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { lora } from '@/lib/fonts';

// --font-lora on :root (not on a wrapper element), so everything inherits Lora through the theme's
// body font — including portals such as the Drawer, and text without its own fontFamily.
const fontVariables = { ':root': { '--font-lora': lora.style.fontFamily } };

// Set in next.config.mjs: true only for builds made on Vercel, where /_vercel/* scripts exist
const ON_VERCEL = process.env.NEXT_PUBLIC_ON_VERCEL === 'true';

// reducedMotion="user": with the OS "reduce motion" setting on, framer-motion (and the Chakra
// Drawer / Collapse / Menu built on it) skips transform animations. CSS transitions are
// handled in globals.css.
const App: React.FC<AppProps> = ({ Component, pageProps }) => (
  <ChakraProvider theme={theme}>
    <Head>
      {/* Shared by every page (Next.js expects the viewport tag in _app, not in _document) */}
      <meta key="viewport" name="viewport" content="width=device-width, initial-scale=1" />
    </Head>
    <Global styles={fontVariables} />
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <main>
          <Component {...pageProps} />
        </main>
        {ON_VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </LanguageProvider>
    </MotionConfig>
  </ChakraProvider>
);

export default App;
