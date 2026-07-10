"use client";
import React from 'react';
import { MediaItem } from './types';
import ImageViewer from './ImageViewer';
import VideoPlayer from './VideoPlayer';

export function MediaViewer({ item }: { item: MediaItem }) {
  if (!item) return null;
  return (
    <div style={{ display: 'inline-block' }}>
      {item.type === 'video' ? <VideoPlayer item={item} /> : <ImageViewer item={item} />}
    </div>
  );
}

export default MediaViewer;
