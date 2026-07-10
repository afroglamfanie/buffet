"use client";
import React from 'react';
import { MediaItem } from './types';
import styles from './styles.module.css';

export const MediaThumbnail = React.memo(function MediaThumbnail({ item, selected, onClick }: { item: MediaItem; selected: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg overflow-hidden ${selected ? styles.thumbSelected : ''} ${styles.thumb} ${styles.thumbItem}`}
      style={{ width: 96, height: 96 }}
      aria-label={item.alt || item.id}
      aria-pressed={selected}
    >
      {item.type === 'video' ? (
        <div className="w-full h-full bg-zinc-900 flex items-center justify-center text-white/70">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 3v18l15-9L5 3z" /></svg>
        </div>
      ) : (
        <img src={item.src} alt={item.alt || ''} loading="lazy" decoding="async" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }} />
      )}
    </button>
  );
});

export default MediaThumbnail;
