import { ColorModeScript } from '@chakra-ui/react';
import { Head, Html, Main, NextScript } from 'next/document';
import theme from '@/theme';

/**
 * `lang` is the language of the prerendered HTML (English); LanguageProvider keeps it in sync
 * with the language the visitor picks. ColorModeScript applies the stored color mode before the
 * first paint (Chakra UI v2 + Pages Router setup).
 */
const Document = () => (
  <Html lang="en">
    <Head>
      <link rel="icon" href="/favicon.ico" sizes="any" />
      <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
      <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />
      <meta name="theme-color" media="(prefers-color-scheme: dark)" content="#202023" />
      <meta name="theme-color" media="(prefers-color-scheme: light)" content="#ebf3fc" />
    </Head>
    <body>
      <ColorModeScript initialColorMode={theme.config.initialColorMode} />
      <Main />
      <NextScript />
    </body>
  </Html>
);

export default Document;
