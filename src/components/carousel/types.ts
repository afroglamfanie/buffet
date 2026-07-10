export type MediaType = 'image' | 'video';

export interface ImageMediaItem {
  id: string;
  type: 'image';
  src: string;
  alt?: string;
}

export interface VideoMediaItem {
  id: string;
  type: 'video';
  src: string;
  poster?: string;
  alt?: string;
}

export type MediaItem = ImageMediaItem | VideoMediaItem;
