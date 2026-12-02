const UPLOAD = '/upload/';

const isCloudinary = (src: string) => src.includes('res.cloudinary.com');

/**
 * Ask Cloudinary for a resized, auto-format (AVIF/WebP), auto-quality copy.
 * Cloudinary's CDN does the work, so images stay fast without using the
 * host's image-optimisation quota.
 */
export function cldImage(src: string, width: number, extra = ''): string {
  if (!isCloudinary(src) || !src.includes(UPLOAD)) return src;
  const t = ['f_auto', 'q_auto:best', `w_${width}`, 'c_limit', extra]
    .filter(Boolean)
    .join(',');
  return src.replace(UPLOAD, `${UPLOAD}${t}/`);
}

/** A 1200x630 crop of a Cloudinary image for Open Graph cards. */
export function cldOgImage(src: string): string {
  if (!isCloudinary(src) || !src.includes(UPLOAD)) return src;
  return src.replace(UPLOAD, `${UPLOAD}f_jpg,q_auto,w_1200,h_630,c_fill,g_north/`);
}

export function isMp4(url: string): boolean {
  return /\.mp4(\?|$)/.test(url);
}
