"use client";
import React from 'react';
import { MediaItem } from './types';
import MediaThumbnail from './MediaThumbnail';

export function MediaThumbnailStrip({ items, current, onSelect }: { items: MediaItem[]; current: number; onSelect: (i: number) => void }) {
  return (
    <div className="mt-4 overflow-x-auto py-2 thumbStrip">
      <div className="flex gap-3 items-center px-2 md:px-6 thumbContainer">
        {items.map((it, i) => (
          <div key={it.id} className="thumbItem">
            <MediaThumbnail item={it} selected={i === current} onClick={() => onSelect(i)} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default MediaThumbnailStrip;
