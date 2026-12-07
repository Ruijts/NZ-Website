// Zoekt foto's en video's op bestandsnaam (zonder extensie) in src/assets.
import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>('../assets/photos/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});
const videos = import.meta.glob<string>('../assets/video/*.mp4', { eager: true, query: '?url', import: 'default' });

const baseName = (path: string): string => path.split('/').pop()?.replace(/\.\w+$/, '') ?? '';

export function findImage(file: string): ImageMetadata | undefined {
  return Object.entries(images).find(([path]) => baseName(path) === file)?.[1].default;
}

export function findVideo(file: string): string | undefined {
  return Object.entries(videos).find(([path]) => baseName(path) === file)?.[1];
}

/** Liggend of staand, afgeleid van het bestand zelf. */
export function isWide(file: string): boolean {
  const image = findImage(file);
  return image ? image.width >= image.height : true;
}

/** De breedtes waarin een foto wordt aangeboden: nooit groter dan het origineel. */
export function photoWidths(image: ImageMetadata): number[] {
  return [480, 768, 1080, 1440, 1920].filter((w) => w < image.width).concat(image.width);
}
