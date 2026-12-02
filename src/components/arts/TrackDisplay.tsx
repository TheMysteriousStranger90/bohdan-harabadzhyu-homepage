import React, {useEffect, useRef, useState} from 'react';
import {Box, chakra, Flex, IconButton, Spinner, Text} from '@chakra-ui/react';
import {FiPause, FiPlay} from 'react-icons/fi';
import {useLanguage} from '@/context/LanguageContext';
import translations from '@/data/translations';
import type {Track} from './ArtsSidebar';

interface TrackDisplayProps {
  /** All tracks: each one gets its own hidden SoundCloud iframe (see the pool notes below) */
  tracks: Track[];
  /** The selected track */
  track: Track;
  /** When false, only the hidden audio iframes stay mounted and playback pauses */
  visible: boolean;
}

// --- Minimal typings for the SoundCloud Widget API ---
interface SCWidget {
  bind: (event: string, callback: (e?: {currentPosition: number}) => void) => void;
  unbind: (event: string) => void;
  play: () => void;
  pause: () => void;
  seekTo: (ms: number) => void;
  getDuration: (callback: (ms: number) => void) => void;
}

declare global {
  interface Window {
    SC?: {
      Widget: ((el: HTMLIFrameElement) => SCWidget) & {
        Events: Record<string, string>;
      };
    };
  }
}

// Load https://w.soundcloud.com/player/api.js once, shared between mounts
let widgetApiPromise: Promise<void> | null = null;
const loadWidgetApi = (): Promise<void> => {
  if (window.SC?.Widget) return Promise.resolve();
  if (!widgetApiPromise) {
    widgetApiPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'https://w.soundcloud.com/player/api.js';
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        widgetApiPromise = null;
        reject(new Error('Failed to load SoundCloud Widget API'));
      };
      document.body.appendChild(script);
    });
  }
  return widgetApiPromise;
};

// Keyboard seeking: arrows move by SEEK_STEP_MS, PageUp/PageDown by SEEK_PAGE_MS
const SEEK_STEP_MS = 5_000;
const SEEK_PAGE_MS = 15_000;

// If a track's widget is not ready by then, show a fallback message instead of an endless
// spinner (for a background track: move on to the next one). A late READY still recovers it.
const PLAYER_TIMEOUT_MS = 15_000;

const embedSrc = (url: string) =>
  'https://w.soundcloud.com/player/?url=' + encodeURIComponent(url) + '&auto_play=false&show_teaser=false';

interface TrackStatus {
  ready: boolean;
  duration: number; // ms
  timedOut: boolean;
}

const INITIAL_STATUS: TrackStatus = {ready: false, duration: 0, timedOut: false};

const formatTime = (ms: number) => {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};

// SoundCloud logo (simple-icons), inlined so it inherits the text color
const SoundCloudIcon: React.FC<{size?: number}> = ({size = 16}) => (
  <chakra.svg
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    w={`${size}px`}
    h={`${size}px`}
    fill="currentColor"
    display="inline-block"
    verticalAlign="-2px"
    mr={2}
  >
    <path d="M23.999 14.165c-.052 1.796-1.612 3.169-3.4 3.169h-8.18a.68.68 0 0 1-.675-.683V7.862a.747.747 0 0 1 .452-.724s.75-.513 2.333-.513a5.364 5.364 0 0 1 2.763.755 5.433 5.433 0 0 1 2.57 3.54c.282-.08.574-.121.868-.12.884 0 1.73.358 2.347.992s.948 1.49.922 2.373ZM10.721 8.421c.247 2.98.427 5.697 0 8.672a.264.264 0 0 1-.53 0c-.395-2.946-.22-5.718 0-8.672a.264.264 0 0 1 .53 0ZM9.072 9.448c.285 2.659.37 4.986-.006 7.655a.277.277 0 0 1-.55 0c-.331-2.63-.256-5.02 0-7.655a.277.277 0 0 1 .556 0Zm-1.663-.257c.27 2.726.39 5.171 0 7.904a.266.266 0 0 1-.532 0c-.38-2.69-.257-5.21 0-7.904a.266.266 0 0 1 .532 0Zm-1.647.77a26.108 26.108 0 0 1-.008 7.147.272.272 0 0 1-.542 0 27.955 27.955 0 0 1 0-7.147.275.275 0 0 1 .55 0Zm-1.67 1.769c.421 1.865.228 3.5-.029 5.388a.257.257 0 0 1-.514 0c-.21-1.858-.398-3.549 0-5.389a.272.272 0 0 1 .543 0Zm-1.655-.273c.388 1.897.26 3.508-.01 5.412-.026.28-.514.283-.54 0-.244-1.878-.347-3.54-.01-5.412a.283.283 0 0 1 .56 0Zm-1.668.911c.4 1.268.257 2.292-.026 3.572a.257.257 0 0 1-.514 0c-.241-1.262-.354-2.312-.023-3.572a.283.283 0 0 1 .563 0Z"/>
  </chakra.svg>
);

/**
 * Custom player on top of hidden SoundCloud widgets.
 *
 * Iframe pool: every track has its own hidden iframe, created once and never re-pointed.
 * widget.load() re-downloads the whole SoundCloud player page inside the iframe (measured 1–15 s
 * per switch), so instead the selected track's iframe is mounted first, and after the track view
 * has been shown once, the others are preloaded in the background one at a time. Switching to a
 * preloaded track is instant. Iframes are never unmounted or shrunk: that crashes the widget script.
 */
const TrackDisplay: React.FC<TrackDisplayProps> = ({tracks, track, visible}) => {
  const {language} = useLanguage();
  const t = translations[language];

  const barRef = useRef<HTMLDivElement>(null);
  const seekingRef = useRef(false);
  const iframesRef = useRef(new Map<number, HTMLIFrameElement>());
  const iframeRefCallbacks = useRef(new Map<number, (el: HTMLIFrameElement | null) => void>());
  const widgetsRef = useRef(new Map<number, SCWidget>());
  const timersRef = useRef(new Map<number, number>());
  const timersStartedRef = useRef(new Set<number>());
  // Tracks that have played since they were last selected — reset to 0:00 when switching away
  const playedRef = useRef(new Set<number>());
  const activeIdRef = useRef(track.id);
  const unmountedRef = useRef(false);

  // Track ids that have an iframe, in mount order. The selected track is always among them.
  const [mountedIds, setMountedIds] = useState<number[]>([track.id]);
  if (!mountedIds.includes(track.id)) setMountedIds([...mountedIds, track.id]);

  // Background preloading waits until the track view has been shown once (poem readers don't need it)
  const [shownOnce, setShownOnce] = useState(visible);
  if (visible && !shownOnce) setShownOnce(true);

  const [apiReady, setApiReady] = useState(false);
  // The widget API script failed to load
  const [apiFailed, setApiFailed] = useState(false);
  const [status, setStatus] = useState<Partial<Record<number, TrackStatus>>>({});
  const [playing, setPlaying] = useState(false);
  const [position, setPosition] = useState(0); // ms

  const current = status[track.id];
  const ready = !!current?.ready;
  const duration = current?.duration ?? 0;
  const failed = apiFailed || (!ready && !!current?.timedOut);

  const updateStatus = (id: number, patch: Partial<TrackStatus>) =>
    setStatus(s => ({...s, [id]: {...(s[id] ?? INITIAL_STATUS), ...patch}}));

  // (Re)start a track's readiness timeout; it only fires if the track is still not ready
  const startTimer = (id: number) => {
    window.clearTimeout(timersRef.current.get(id));
    updateStatus(id, {timedOut: false});
    timersRef.current.set(
      id,
      window.setTimeout(() => {
        if (unmountedRef.current) return;
        setStatus(s => (s[id]?.ready ? s : {...s, [id]: {...(s[id] ?? INITIAL_STATUS), timedOut: true}}));
      }, PLAYER_TIMEOUT_MS),
    );
  };

  const iframeRef = (id: number) => {
    let cb = iframeRefCallbacks.current.get(id);
    if (!cb) {
      cb = el => {
        if (el) iframesRef.current.set(id, el);
      };
      iframeRefCallbacks.current.set(id, cb);
    }
    return cb;
  };

  // Load the widget API once; on unmount quiet every widget before the iframes leave the DOM,
  // otherwise the SoundCloud script keeps polling detached elements and throws
  useEffect(() => {
    unmountedRef.current = false;
    loadWidgetApi()
      .then(() => {
        if (!unmountedRef.current) setApiReady(true);
      })
      .catch(() => {
        // The SoundCloud link below still works; the player shows a fallback message
        if (!unmountedRef.current) setApiFailed(true);
      });

    const widgets = widgetsRef.current;
    const timers = timersRef.current;
    const timersStarted = timersStartedRef.current;
    return () => {
      unmountedRef.current = true;
      timers.forEach(id => window.clearTimeout(id));
      timers.clear();
      timersStarted.clear();
      widgets.forEach(widget => {
        try {
          widget.pause();
          if (window.SC) Object.values(window.SC.Widget.Events).forEach(ev => widget.unbind(ev));
        } catch {
          /* iframe already detached */
        }
      });
      widgets.clear();
    };
  }, []);

  // Each newly mounted iframe gets a readiness timeout
  useEffect(() => {
    mountedIds.forEach(id => {
      if (timersStartedRef.current.has(id)) return;
      timersStartedRef.current.add(id);
      startTimer(id);
    });
    // startTimer only touches refs and state setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mountedIds]);

  // Attach a widget to every mounted iframe once the API is there
  useEffect(() => {
    if (!apiReady || !window.SC) return;
    const Events = window.SC.Widget.Events;
    mountedIds.forEach(id => {
      const iframe = iframesRef.current.get(id);
      if (!iframe || widgetsRef.current.has(id)) return;
      const widget = window.SC!.Widget(iframe);
      widgetsRef.current.set(id, widget);
      const isActive = () => !unmountedRef.current && activeIdRef.current === id;

      widget.bind(Events.READY, () => {
        if (unmountedRef.current) return;
        window.clearTimeout(timersRef.current.get(id));
        updateStatus(id, {ready: true, timedOut: false});
        widget.getDuration(ms => {
          if (!unmountedRef.current) updateStatus(id, {duration: ms});
        });
      });
      widget.bind(Events.PLAY, () => {
        if (!isActive()) return;
        playedRef.current.add(id);
        setPlaying(true);
      });
      widget.bind(Events.PAUSE, () => {
        if (isActive()) setPlaying(false);
      });
      widget.bind(Events.PLAY_PROGRESS, e => {
        if (isActive() && !seekingRef.current && e) setPosition(e.currentPosition);
      });
      widget.bind(Events.FINISH, () => {
        if (!isActive()) return;
        setPlaying(false);
        setPosition(0);
      });
    });
  }, [apiReady, mountedIds]);

  // Switching tracks: stop the previous one (back to 0:00) and show the new one from the start
  useEffect(() => {
    const prevId = activeIdRef.current;
    if (prevId === track.id) return;
    activeIdRef.current = track.id;

    const prev = widgetsRef.current.get(prevId);
    if (prev) {
      prev.pause();
      if (playedRef.current.has(prevId)) prev.seekTo(0);
    }
    playedRef.current.delete(prevId);
    seekingRef.current = false;
    setPlaying(false);
    setPosition(0);
    // A background track that timed out gets a fresh chance now that it is wanted
    if (timersStartedRef.current.has(track.id)) startTimer(track.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track.id]);

  // Background preloading: one track at a time, after the selected one is ready
  useEffect(() => {
    if (!shownOnce || apiFailed || !ready) return;
    const loading = mountedIds.some(id => id !== track.id && !status[id]?.ready && !status[id]?.timedOut);
    if (loading) return;
    const index = tracks.findIndex(x => x.id === track.id);
    const next = [...tracks.slice(index + 1), ...tracks.slice(0, index)].find(x => !mountedIds.includes(x.id));
    if (next) setMountedIds(ids => (ids.includes(next.id) ? ids : [...ids, next.id]));
  }, [shownOnce, apiFailed, ready, mountedIds, status, track.id, tracks]);

  // Hidden (user switched to a poem) — pause, keep position
  useEffect(() => {
    if (!visible) widgetsRef.current.get(activeIdRef.current)?.pause();
  }, [visible]);

  const togglePlay = () => {
    const widget = widgetsRef.current.get(track.id);
    if (!widget || !ready) return;
    if (playing) widget.pause();
    else widget.play();
  };

  const positionFromPointer = (clientX: number) => {
    const bar = barRef.current;
    if (!bar || !duration) return 0;
    const rect = bar.getBoundingClientRect();
    const ratio = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
    return ratio * duration;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ready || !duration) return;
    seekingRef.current = true;
    barRef.current?.setPointerCapture(e.pointerId);
    setPosition(positionFromPointer(e.clientX));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!seekingRef.current) return;
    setPosition(positionFromPointer(e.clientX));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!seekingRef.current) return;
    seekingRef.current = false;
    const newPosition = positionFromPointer(e.clientX);
    setPosition(newPosition);
    widgetsRef.current.get(track.id)?.seekTo(newPosition);
  };

  // The gesture was interrupted (scroll took over, pointer capture lost): stop seeking without
  // jumping, so PLAY_PROGRESS updates the bar again.
  const handlePointerCancel = () => {
    seekingRef.current = false;
  };

  // Keyboard support for the seek slider (WAI-ARIA slider pattern)
  const seekBy = (deltaMs: number) => {
    const next = Math.min(Math.max(position + deltaMs, 0), duration);
    setPosition(next);
    widgetsRef.current.get(track.id)?.seekTo(next);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!ready || !duration) return;
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowUp':
        seekBy(SEEK_STEP_MS);
        break;
      case 'ArrowLeft':
      case 'ArrowDown':
        seekBy(-SEEK_STEP_MS);
        break;
      case 'PageUp':
        seekBy(SEEK_PAGE_MS);
        break;
      case 'PageDown':
        seekBy(-SEEK_PAGE_MS);
        break;
      case 'Home':
        seekBy(-duration);
        break;
      case 'End':
        seekBy(duration);
        break;
      default:
        return;
    }
    e.preventDefault();
  };

  const seekable = ready && duration > 0;
  const progressPercent = duration ? (position / duration) * 100 : 0;

  return (
    <>
      {/* Hidden SoundCloud iframes (the pool) — audio engines only, the UI is ours.
          Mounted permanently (even when a poem is shown) and kept at a real size offscreen:
          removing or shrinking them crashes the widget script */}
      {mountedIds.map(id => {
        const item = tracks.find(x => x.id === id);
        if (!item) return null;
        return (
          <chakra.iframe
            key={id}
            ref={iframeRef(id)}
            title={item.title}
            src={embedSrc(item.url)}
            allow="autoplay; encrypted-media"
            position="fixed"
            top="-200px"
            left="-500px"
            w="400px"
            h="166px"
            opacity={0}
            pointerEvents="none"
            border="none"
            aria-hidden="true"
            tabIndex={-1}
          />
        );
      })}

      {visible && (
        <Flex
          flex="1"
          align="flex-start"
          justify="center"
          p={{base: 4, md: 10}}
          overflowY="auto"
          pt={{base: 6, md: 10}}
        >
          <Box
            boxShadow="lg"
            maxW="520px"
            w="full"
            rounded="xs"
            p={{base: 4, md: 6}}
            bg="card.bg"
            transition="transform 0.2s, box-shadow 0.2s"
            _hover={{transform: 'translateY(-4px)', boxShadow: '2xl'}}
            textAlign="center"
          >
            <chakra.p
              fontWeight="bold"
              fontSize={{base: 16, md: 20}}
              color="card.fg"
              mb={5}
            >
              {track.title}
            </chakra.p>

            {/* Custom player (or a fallback message if the SoundCloud widget is unavailable) */}
            {failed ? (
              <Text role="status" color="card.fg">
                {t.arts.playerUnavailable}
              </Text>
            ) : (
              <Flex align="center" gap={4}>
                <IconButton
                  aria-label={playing ? t.arts.pause : t.arts.play}
                  icon={
                    ready
                      ? playing
                        ? <FiPause size={20} />
                        : <FiPlay size={20} style={{marginLeft: '2px'}} />
                      : <Spinner size="sm" color="card.bg" />
                  }
                  onClick={togglePlay}
                  isDisabled={!ready}
                  isRound
                  size="lg"
                  bg="player.button"
                  color="card.bg"
                  flexShrink={0}
                  transition="transform 0.15s, background 0.15s"
                  _hover={{bg: 'player.buttonHover', transform: 'scale(1.06)'}}
                  _active={{bg: 'player.buttonHover', transform: 'scale(0.97)'}}
                  _disabled={{bg: 'player.button', cursor: 'default', opacity: 0.8}}
                />

                <Box flex="1">
                  {/* Progress bar — click or drag to seek */}
                  <Box
                    ref={barRef}
                    position="relative"
                    h="8px"
                    borderRadius="full"
                    bg="player.track"
                    cursor={ready ? 'pointer' : 'default'}
                    sx={{touchAction: 'none'}}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    onPointerCancel={handlePointerCancel}
                    onLostPointerCapture={handlePointerCancel}
                    onKeyDown={handleKeyDown}
                    role="slider"
                    tabIndex={seekable ? 0 : -1}
                    aria-label={t.arts.seek}
                    aria-disabled={!seekable}
                    aria-orientation="horizontal"
                    aria-valuemin={0}
                    aria-valuemax={Math.round(duration / 1000)}
                    aria-valuenow={Math.round(position / 1000)}
                    aria-valuetext={`${formatTime(position)} ${t.arts.timeOf} ${duration ? formatTime(duration) : '–:––'}`}
                    _focusVisible={{outline: '2px solid', outlineColor: 'player.fill', outlineOffset: '4px'}}
                  >
                    <Box
                      position="absolute"
                      left={0}
                      top={0}
                      bottom={0}
                      w={`${progressPercent}%`}
                      borderRadius="full"
                      bg="player.fill"
                      transition={seekingRef.current ? 'none' : 'width 0.2s linear'}
                    />
                  </Box>

                  <Flex justify="space-between" mt={1.5}>
                    <Text fontSize="xs" color="card.fg" opacity={0.75}>
                      {formatTime(position)}
                    </Text>
                    <Text fontSize="xs" color="card.fg" opacity={0.75}>
                      {duration ? formatTime(duration) : '–:––'}
                    </Text>
                  </Flex>
                </Box>
              </Flex>
            )}

            {/* Attribution link — required by SoundCloud when using a custom UI */}
            <chakra.p fontSize="14px" color="card.fg" mt={5} opacity={0.7}>
              <chakra.a
                href={track.url}
                target="_blank"
                rel="noopener noreferrer"
                display="inline-flex"
                alignItems="center"
                _hover={{color: 'card.linkHover'}}
              >
                <SoundCloudIcon />
                {t.arts.listenOn} ↗
              </chakra.a>
            </chakra.p>
          </Box>
        </Flex>
      )}
    </>
  );
};

export default TrackDisplay;
