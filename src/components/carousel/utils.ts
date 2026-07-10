import { MediaItem } from './types';

export const isVideo = (item: MediaItem) => item.type === 'video';

export const buildSrc = (name: string) => `/midia/${name}`;

export function preloadMedia(item: MediaItem) {
	if (!item) return;
	if (item.type === 'image') {
		const img = new Image();
		img.src = item.src;
		return img;
	}
	// for video, preload metadata only
	if (item.type === 'video') {
		try {
			const v = document.createElement('video');
			v.preload = 'metadata';
			v.src = item.src;
			return v;
		} catch (e) {
			return null;
		}
	}
}
