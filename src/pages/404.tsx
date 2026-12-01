import type { NextPage } from 'next';
import Head from 'next/head';
import NextLink from 'next/link';
import { Box, chakra, Flex, Link } from '@chakra-ui/react';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';
import { SITE_NAME } from '@/lib/site';

/** Site-styled 404: same page gradient and card as the homepage, EN / RU. */
const NotFoundPage: NextPage = () => {
  const { language } = useLanguage();
  const t = translations[language].notFound;

  return (
    <>
      <Head>
        <title>{`${t.title} | ${SITE_NAME}`}</title>
        <meta name="robots" content="noindex" />
      </Head>

      <Flex
        minH="100vh"
        sx={{ '@supports (height: 100dvh)': { minHeight: '100dvh' } }}
        align="center"
        justify="center"
        p={5}
        bgGradient="linear(to-r, page.bg, page.bgEnd)"
      >
        <Box
          maxW="480px"
          w="full"
          p={{ base: 8, md: 10 }}
          rounded="xs"
          boxShadow="lg"
          bg="card.bg"
          color="card.fg"
          textAlign="center"
        >
          <chakra.h1 fontSize={{ base: 48, md: 64 }} fontWeight="bold" lineHeight={1}>
            404
          </chakra.h1>
          <chakra.p fontSize={22} fontWeight="bold" mt={4}>
            {t.title}
          </chakra.p>
          <chakra.p fontSize={18} mt={3}>
            {t.text}
          </chakra.p>
          <Link
            as={NextLink}
            href="/"
            display="inline-block"
            mt={8}
            fontSize={18}
            fontWeight="bold"
            textDecoration="underline"
            _hover={{ color: 'card.linkHover' }}
          >
            {t.home}
          </Link>
        </Box>
      </Flex>
    </>
  );
};

export default NotFoundPage;
