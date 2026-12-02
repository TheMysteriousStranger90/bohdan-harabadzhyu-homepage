import {
  Flex, Box, useDisclosure,
  Drawer, DrawerOverlay, DrawerContent, DrawerCloseButton, IconButton,
} from '@chakra-ui/react';
import { FiMenu } from 'react-icons/fi';
import ArtsSidebar from '@/components/arts/ArtsSidebar';
import PoemDisplay from '@/components/arts/PoemDisplay';
import TrackDisplay from '@/components/arts/TrackDisplay';
import type { Poem, Track } from '@/components/arts/ArtsSidebar';
import poemsData from '@/assets/data/poems.json';
import tracksData from '@/assets/data/tracks.json';
import { NextPage } from 'next';
import { useCallback, useRef, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { parseId } from '@/lib/query';
import { useLanguage } from '@/context/LanguageContext';
import translations from '@/data/translations';

const ArtsPage: NextPage = () => {
  const poems: Poem[] = poemsData.poems;
  const tracks: Track[] = tracksData.tracks;
  const router = useRouter();
  const { language } = useLanguage();
  const t = translations[language];

  // The URL is the single source of truth for the selection, so every poem/track has a
  // shareable link: /arts?poem=3 or /arts?track=2. (On the statically prerendered page
  // router.query is empty until hydration, which falls back to the first poem — same as the HTML.)
  // A valid ?track wins over ?poem; unknown ids fall back to the first poem.
  const selectedTrack = tracks.find(t => t.id === parseId(router.query.track)) ?? null;
  const selectedPoem: Poem | null = selectedTrack
    ? null
    : (poems.find(p => p.id === parseId(router.query.poem)) ?? poems[0] ?? null);

  // TrackDisplay stays mounted even when a poem is shown — it owns the hidden SoundCloud
  // iframe — so it always needs a track. Adjust state during render (not in an effect) so it
  // never shows the previous track's title for a frame.
  const [activeTrack, setActiveTrack] = useState<Track>(tracks[0]);
  if (selectedTrack && selectedTrack.id !== activeTrack.id) {
    setActiveTrack(selectedTrack);
  }

  const { isOpen, onOpen, onClose } = useDisclosure();
  const pendingDrawerHrefRef = useRef<string | null>(null);

  const handleDrawerNavigate = useCallback((href: string) => {
    pendingDrawerHrefRef.current = href;
    onClose();
  }, [onClose]);

  const handleDrawerCloseComplete = useCallback(() => {
    const href = pendingDrawerHrefRef.current;
    if (!href) return;
    pendingDrawerHrefRef.current = null;
    if (router.asPath === href) return;
    void router.replace(href, undefined, { shallow: true, scroll: false });
  }, [router]);

  const pageTitle = selectedTrack
    ? `${selectedTrack.title} | Arts`
    : selectedPoem
      ? `${selectedPoem.title} | Arts`
      : 'Arts';

  return (
    <>
      <Head>
        <title>{`Bohdan Harabadzhyu | ${pageTitle}`}</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <Flex
        direction="column"
        h="100vh"
        sx={{ '@supports (height: 100dvh)': { height: '100dvh' } }}
        overflow="hidden"
        bgGradient="linear(to-r, page.bg, page.bgEnd)"
      >
        {/* Mobile top bar */}
        <Flex
          display={{ base: 'flex', md: 'none' }}
          align="center"
          px={4}
          py={3}
          bg="panel.bg"
          flexShrink={0}
        >
          <IconButton
            aria-label={t.arts.openList}
            icon={<FiMenu size={20} />}
            onClick={onOpen}
            variant="ghost"
            color="panel.accent"
          />
        </Flex>

        <Flex flex="1" minH={0}>
          <Box display={{ base: 'none', md: 'block' }}>
            <ArtsSidebar
              poems={poems}
              tracks={tracks}
              selectedPoemId={selectedPoem?.id ?? null}
              selectedTrackId={selectedTrack?.id ?? null}
            />
          </Box>

          {/* TrackDisplay stays mounted even when a poem is shown — it owns the
              hidden SoundCloud iframes, and unmounting them crashes the widget script */}
          {selectedTrack === null && selectedPoem && (
            <PoemDisplay key={selectedPoem.id} poem={selectedPoem} />
          )}
          <TrackDisplay
            tracks={tracks}
            track={activeTrack}
            visible={selectedTrack !== null}
          />
        </Flex>
      </Flex>

      <Drawer
        isOpen={isOpen}
        placement="left"
        onClose={onClose}
        onCloseComplete={handleDrawerCloseComplete}
        size="xs"
      >
        <DrawerOverlay />
        <DrawerContent
          bg="panel.bg"
          sx={{ '@supports (height: 100dvh)': { height: '100dvh', maxHeight: '100dvh' } }}
        >
          <DrawerCloseButton zIndex={2} />
          <ArtsSidebar
            poems={poems}
            tracks={tracks}
            selectedPoemId={selectedPoem?.id ?? null}
            selectedTrackId={selectedTrack?.id ?? null}
            onNavigate={handleDrawerNavigate}
            variant="drawer"
          />
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default ArtsPage;
