"use client";
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mediaItems } from './mediaData';
import { MediaItem } from './types';
import styles from './gallery.module.css';

const breakpoints = { desktop: 1024, tablet: 768 };

function buildColumns<T>(items: T[], count: number) {
  const cols = Array.from({ length: count }, () => [] as T[]);
  items.forEach((item, index) => {
    cols[index % count].push(item);
  });
  return cols;
}

function isVideo(item: MediaItem): item is Extract<MediaItem, { type: 'video' }> {
  return item.type === 'video';
}

function useIsomorphicLayoutEffect(effect: React.EffectCallback, deps: React.DependencyList) {
  useEffect(effect, deps);
}

function MediaGridItem({
  item,
  onOpen,
}: {
  item: MediaItem;
  onOpen: (item: MediaItem) => void;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const element = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px', threshold: 0.1 }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article className={styles.card}>
      <button className={styles.mediaButton} onClick={() => onOpen(item)} ref={ref}>
        <div className={styles.mediaWrapper}>
          {isVisible ? (
            isVideo(item) ? (
              // custom video preview with poster + play overlay for better mobile behavior
              <div className={`${styles.mediaAspect} ${styles.portrait}`}>
                {!isPlaying ? (
                  <>
                    <div
                      className={styles.posterLayer}
                      style={{ backgroundImage: `url(${item.poster})` }}
                    />
                    <div className={styles.playOverlay}>
                      <div
                        role="button"
                        tabIndex={0}
                        className={styles.playButton}
                        aria-label="Reproduzir vídeo"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsPlaying(true);
                        }}
                        onKeyDown={(e) => {
                          const key = (e as React.KeyboardEvent).key;
                          if (key === 'Enter' || key === ' ' || key === 'Spacebar') {
                            e.preventDefault();
                            setIsPlaying(true);
                          }
                        }}
                      >
                        <svg viewBox="0 0 24 24" className={styles.playIcon} fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="12" cy="12" r="11" stroke="rgba(255,255,255,0.12)" strokeWidth="1" fill="rgba(255,255,255,0.03)" />
                          <path d="M10 8L16 12L10 16V8Z" fill="var(--primary)" />
                        </svg>
                      </div>
                    </div>
                  </>
                ) : (
                  <video
                    src={item.src}
                    poster={item.poster}
                    controls
                    playsInline
                    className={styles.mediaCover}
                    onClick={(e) => e.stopPropagation()}
                    autoPlay
                  />
                )}
              </div>
            ) : (
              <img
                src={item.src}
                alt={item.alt || item.id}
                className={styles.media}
                loading="lazy"
              />
            )
          ) : (
            <div className={styles.placeholder} />
          )}
        </div>
      </button>
    </article>
  );
}

export function MediaGallery() {
  const [columns, setColumns] = useState(4);
  const [selected, setSelected] = useState<MediaItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const calculate = () => {
      const width = window.innerWidth;
      if (width >= breakpoints.desktop) setColumns(4);
      else if (width >= breakpoints.tablet) setColumns(2);
      else setColumns(1);
    };
    calculate();
    window.addEventListener('resize', calculate);
    return () => window.removeEventListener('resize', calculate);
  }, []);

  const items = useMemo(() => mediaItems, []);
  const galleryColumns = useMemo(() => buildColumns(items, columns), [items, columns]);

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
      if (event.key === 'ArrowRight') setLightboxIndex((i) => (i + 1) % items.length);
      if (event.key === 'ArrowLeft') setLightboxIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected, items.length]);

  useEffect(() => {
    if (selected) {
      const index = items.findIndex((item) => item.id === selected.id);
      setLightboxIndex(index >= 0 ? index : 0);
    }
  }, [selected, items]);

  const openLightbox = (item: MediaItem) => {
    setSelected(item);
  };

  const closeLightbox = () => setSelected(null);
  const showPrev = () => setLightboxIndex((i) => (i - 1 + items.length) % items.length);
  const showNext = () => setLightboxIndex((i) => (i + 1) % items.length);

  const lightboxItem = selected ? items[lightboxIndex] : null;

  // Swipe handling for lightbox (touch + pointer fallback)
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);
  const onTouchStartLB = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };
  const onTouchMoveLB = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const x = e.touches[0].clientX;
    touchDeltaX.current = x - touchStartX.current;
  };
  const onTouchEndLB = () => {
    const delta = touchDeltaX.current;
    touchStartX.current = null;
    touchDeltaX.current = 0;
    const threshold = 60;
    if (Math.abs(delta) > threshold) {
      if (delta < 0) showNext();
      else showPrev();
    }
  };

  // Pointer events for devices that support pointer (improves desktop dragging)
  const pointerStartX = useRef<number | null>(null);
  const pointerDeltaX = useRef<number>(0);
  const onPointerDownLB = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
    pointerDeltaX.current = 0;
    // capture pointer to receive move/up outside the element
    (e.target as Element).setPointerCapture?.(e.pointerId);
  };
  const onPointerMoveLB = (e: React.PointerEvent) => {
    if (pointerStartX.current === null) return;
    pointerDeltaX.current = e.clientX - pointerStartX.current;
  };
  const onPointerUpLB = (e: React.PointerEvent) => {
    const delta = pointerDeltaX.current;
    pointerStartX.current = null;
    pointerDeltaX.current = 0;
    try { (e.target as Element).releasePointerCapture?.(e.pointerId); } catch {}
    const threshold = 80;
    if (Math.abs(delta) > threshold) {
      if (delta < 0) showNext();
      else showPrev();
    }
  };

  return (
    <section className={styles.gallerySection} aria-label="Galeria de mídia premium">
      <div className={styles.deck} ref={galleryRef}>
        {galleryColumns.map((column, columnIndex) => (
          <div key={`col-${columnIndex}`} className={styles.column}>
            {column.map((item) => (
              <MediaGridItem key={item.id} item={item} onOpen={openLightbox} />
            ))}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            className={styles.lightboxOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <div
              className={styles.lightboxContent}
              onClick={(event) => event.stopPropagation()}
              onTouchStart={onTouchStartLB}
              onTouchMove={onTouchMoveLB}
              onTouchEnd={onTouchEndLB}
              onPointerDown={onPointerDownLB}
              onPointerMove={onPointerMoveLB}
              onPointerUp={onPointerUpLB}
            >
              <button className={styles.closeButton} onClick={closeLightbox} aria-label="Fechar lightbox">
                ×
              </button>
              <div className={styles.lightboxInner}>
                {isVideo(lightboxItem) ? (
                  <video
                    src={lightboxItem.src}
                    poster={lightboxItem.poster}
                    controls
                    playsInline
                    autoPlay
                    className={styles.lightboxMedia}
                  />
                ) : (
                  <img
                    src={lightboxItem.src}
                    alt={lightboxItem.alt || lightboxItem.id}
                    className={styles.lightboxMedia}
                  />
                )}
              </div>
              <button className={styles.navButton} onClick={showPrev} aria-label="Anterior">
                ←
              </button>
              <button className={styles.navButton} onClick={showNext} aria-label="Próximo">
                →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default MediaGallery;
