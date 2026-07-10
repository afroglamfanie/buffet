"use client";
import React from 'react';
import { VideoMediaItem } from './types';

export function VideoPlayer({ item }: { item: VideoMediaItem }) {
  return (
    <div className="w-full h-full flex items-center justify-center" style={{ overflow: 'hidden', background: 'transparent' }}>
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <video
          src={item.src}
          poster={item.poster}
          controls
          playsInline
          style={{
            width: 'auto',
            height: 'auto',
            maxWidth: '100vw',
            maxHeight: '100vh',
            display: 'block',
            margin: '0 auto',
            background: 'transparent'
          }}
        />
      </div>
    </div>
  );
}

export default VideoPlayer;
