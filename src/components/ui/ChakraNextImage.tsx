import NextImage from 'next/image';
import { chakra } from '@chakra-ui/react';

// next/image props that must reach NextImage itself; everything else is a Chakra style prop.
const NEXT_IMAGE_PROPS = new Set([
  'src', 'alt', 'width', 'height', 'fill', 'sizes', 'quality', 'priority', 'loading',
  'placeholder', 'blurDataURL', 'unoptimized', 'onLoad', 'onError', 'draggable',
]);

/**
 * next/image (resized, AVIF/WebP, lazy by default) that also accepts Chakra style props,
 * so it can replace Chakra's <Image> one-to-one.
 */
const ChakraNextImage = chakra(NextImage, {
  shouldForwardProp: prop => NEXT_IMAGE_PROPS.has(prop),
});

export default ChakraNextImage;
