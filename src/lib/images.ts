// Image helpers (docs/SPEC.md §7). Widths larger than the original are dropped (no upscaling).
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';

export const PHOTO_WIDTHS = [480, 960, 1440, 2000];

export function widthsFor(img: ImageMetadata, widths: number[] = PHOTO_WIDTHS): number[] {
  const fit = widths.filter((w) => w < img.width);
  return [...fit, Math.min(img.width, Math.max(...widths))];
}

/** URL of the large (≤2000 px) WebP used by the lightbox. Built at build time, fetched only when the lightbox opens. */
export async function zoomSrc(img: ImageMetadata, max = 2000): Promise<string> {
  const r = await getImage({ src: img, width: Math.min(img.width, max), format: 'webp' });
  return r.src;
}
