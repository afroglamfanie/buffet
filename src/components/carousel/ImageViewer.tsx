"use client";
import React from 'react';
import { MediaItem } from './types';

export function ImageViewer({ item }: { item: MediaItem }) {
  return (
    <div className="w-full h-full flex items-center justify-center" style={{ overflow: 'hidden', background: 'transparent' }}>
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <img
          src={item.src}
          alt={item.alt || ''}
          draggable={false}
          decoding="async"
          loading="eager"
          style={{
            width: 'auto',
            height: 'auto',
            maxWidth: '100vw',
            maxHeight: '100vh',
            display: 'block',
            margin: '0 auto'
          }}
        />
      </div>
    </div>
  );
}

export default ImageViewer;
