'use client';

import Image, { type ImageLoader, type ImageProps } from 'next/image';
import { cldImage } from '@/lib/cloudinary';

// Cloudinary resizes and converts (AVIF/WebP) on its own CDN, so images load
// fast without going through the host's image optimiser.
const cloudinaryLoader: ImageLoader = ({ src, width }) => cldImage(src, width);

export function CloudImage(props: ImageProps) {
  // eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through props
  return <Image loader={cloudinaryLoader} {...props} />;
}
