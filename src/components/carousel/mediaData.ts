import { MediaItem } from './types';
import { buildSrc } from './utils';

// Replaced media list per user request — images point to generated JPG slides when available.
// Auto-generated media list from `public/midia` — reflects current files in the folder.
export const mediaItems: MediaItem[] = [
  { id: 'decor6', type: 'image', src: buildSrc('decor6.jpg'), alt: 'Decor 6' },
  { id: 'video1', type: 'video', src: buildSrc('video1.mp4'), poster: buildSrc('video1.jpg'), alt: 'Vídeo 1' },
  { id: 'decor7', type: 'image', src: buildSrc('decor7.jpg'), alt: 'Decor 7' },
  { id: 'video2', type: 'video', src: buildSrc('video2.mp4'), poster: buildSrc('video2.jpg'), alt: 'Vídeo 2' },
  { id: 'decor8', type: 'image', src: buildSrc('decor8.jpg'), alt: 'Decor 8' },
  { id: 'decor1', type: 'image', src: buildSrc('decor1.jpg'), alt: 'Decor 1' },
  { id: 'decor2', type: 'image', src: buildSrc('decor2.jpg'), alt: 'Decor 2' },
  { id: 'decor9', type: 'image', src: buildSrc('decor9.jpg'), alt: 'Decor 9' },
  { id: 'decor3', type: 'image', src: buildSrc('decor3.jpg'), alt: 'Decor 3' },
  { id: 'decor4', type: 'image', src: buildSrc('decor4.jpg'), alt: 'Decor 4' },
  { id: 'decor5', type: 'image', src: buildSrc('decor5.jpg'), alt: 'Decor 5' },
];
