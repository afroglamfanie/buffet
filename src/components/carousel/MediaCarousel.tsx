"use client";
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mediaItems } from './mediaData';
import { MediaItem } from './types';
import MediaViewer from './MediaViewer';
import MediaThumbnailStrip from './MediaThumbnailStrip';
import { useSwipe } from './hooks/useSwipe';
import styles from './styles.module.css';
import { preloadMedia } from './utils';

export function MediaCarousel({ itemsProp }: { itemsProp?: MediaItem[] }) {
  const items = itemsProp || mediaItems;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const prev = useCallback(() => setIndex(i => (i === 0 ? items.length - 1 : i - 1)), [items.length]);
  const next = useCallback(() => setIndex(i => (i === items.length - 1 ? 0 : i + 1)), [items.length]);

  const handlePrev = useCallback(() => { setDirection(-1); prev(); }, [prev]);
  const handleNext = useCallback(() => { setDirection(1); next(); }, [next]);

  useSwipe(containerRef, handleNext, handlePrev);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'Escape' && document.fullscreenElement) document.exitFullscreen();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Preload next and previous media for performance
  useEffect(() => {
    const nextIndex = (index + 1) % items.length;
    const prevIndex = (index - 1 + items.length) % items.length;
    const nextItem = items[nextIndex];
    const prevItem = items[prevIndex];
    const n = preloadMedia(nextItem);
    const p = preloadMedia(prevItem);
    return () => {
      // allow garbage collection
      try { if (n && (n as any).src) (n as any).src = ''; } catch {}
      try { if (p && (p as any).src) (p as any).src = ''; } catch {}
    };
  }, [index, items]);

  return (
    <section id="media-carousel" className="py-6">
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div className={`relative mx-auto ${styles.carouselCard}`}>
          <div className={`${styles.mediaStage}`} ref={containerRef} style={{ height: 'auto' }}>
            <div style={{ display: 'inline-block', verticalAlign: 'middle' }}>
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={items[index].id}
                  className={styles.fadeSlide}
                  custom={direction}
                  initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
                  transition={{ duration: 0.32, ease: 'easeOut' }}
                >
                  <div style={{ display: 'inline-block' }}>
                    <MediaViewer item={items[index]} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default MediaCarousel;
