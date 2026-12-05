import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Heart, X } from 'lucide-react';

function IllustratedMemoryCard({ theme = 'sunset' }) {
  return (
    <div className="relative flex aspect-[4/3] w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#2B0816] via-[#4A001F] to-[#14050B] p-4 text-center">
      <svg viewBox="0 0 120 90" className="h-24 w-32 opacity-90">
        {theme === 'mountains' && (
          <>
            <circle cx="60" cy="30" r="14" fill="#D98A9B" opacity="0.45" />
            <path d="M5 82 L38 35 L62 62 L85 28 L115 82 Z" fill="#8B0000" opacity="0.85" />
            <path d="M85 28 L76 42 L85 39 L94 43 Z" fill="#FFF0E5" opacity="0.85" />
          </>
        )}
        {theme === 'cats' && (
          <g fill="#FFF0E5" opacity="0.88">
            <path d="M40 42 L36 22 L53 33 C58 31, 62 31, 67 33 L84 22 L80 42 C85 48, 85 64, 72 70 L48 70 C35 64, 35 48, 40 42 Z" />
            <circle cx="52" cy="48" r="2.5" fill="#4A001F" />
            <circle cx="68" cy="48" r="2.5" fill="#4A001F" />
            <path d="M56 58 L64 58 L60 62 Z" fill="#C21836" />
          </g>
        )}
        {(theme === 'sunset' || theme === 'roses' || theme === 'stars' || theme === 'cake') && (
          <>
            <circle cx="60" cy="44" r="22" fill="#C21836" opacity="0.25" />
            <path
              d="M60 64 C60 64, 38 50, 38 37 C38 29, 44 24, 51 24 C55 24, 58 26, 60 30 C62 26, 65 24, 69 24 C76 24, 82 29, 82 37 C82 50, 60 64, 60 64 Z"
              fill="#C21836"
              opacity="0.88"
            />
          </>
        )}
      </svg>
    </div>
  );
}

function getResponsiveColumnCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export default function MemoryWallScene({ config, onNext }) {
  const { title, subtitle, nextLabel, items } = config.memories;

  const [lightboxItem, setLightboxItem] = useState(null);
  const [brokenImages, setBrokenImages] = useState({});
  const [ratios, setRatios] = useState({});
  const [colCount, setColCount] = useState(getResponsiveColumnCount);

  useEffect(() => {
    const onResize = () => setColCount(getResponsiveColumnCount());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const validItems = useMemo(
    () => items.filter((item) => Boolean(item.imageUrl) && !brokenImages[item.id]),
    [items, brokenImages]
  );

  const stepLightbox = (dir) => {
    if (!lightboxItem || validItems.length <= 1) return;
    const idx = validItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + validItems.length) % validItems.length;
    setLightboxItem(validItems[nextIdx]);
  };

  useEffect(() => {
    if (!lightboxItem) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') setLightboxItem(null);
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  // Balance photos across columns by their actual height/width ratio so no column overflows or looks empty
  const columns = useMemo(() => {
    const cols = Array.from({ length: colCount }, () => []);
    const heights = Array.from({ length: colCount }, () => 0);

    items.forEach((item, originalIndex) => {
      let shortestIdx = 0;
      for (let c = 1; c < colCount; c += 1) {
        if (heights[c] < heights[shortestIdx]) shortestIdx = c;
      }
      cols[shortestIdx].push({ item, originalIndex });
      const aspect = ratios[item.id] || 1;
      heights[shortestIdx] += aspect + 0.35; // include Polaroid caption padding
    });

    return cols;
  }, [items, colCount, ratios]);

  const scrapbookDoodles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: `${(i * 23 + 4) % 94}%`,
        top: `${(i * 31 + 6) % 92}%`,
        type: i % 3 === 0 ? 'heart' : i % 3 === 1 ? 'paw' : 'star',
        rot: (i % 5) * 15 - 30,
      })),
    []
  );

  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center overflow-hidden bg-burgundy-radial px-4 pt-20 pb-20">
      {/* Scrapbook-style doodles (hearts, stars, paw prints) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {scrapbookDoodles.map((d) => (
          <div
            key={d.id}
            className="absolute text-[#C21836]/18"
            style={{ left: d.left, top: d.top, transform: `rotate(${d.rot}deg)` }}
          >
            {d.type === 'heart' && <Heart className="h-5 w-5 fill-current" />}
            {d.type === 'star' && <span className="text-xl text-[#E6C17A]/30">✦</span>}
            {d.type === 'paw' && (
              <svg width="22" height="22" viewBox="0 0 32 32" fill="currentColor">
                <ellipse cx="16" cy="21" rx="6.5" ry="5" />
                <circle cx="8" cy="12" r="2.4" />
                <circle cx="13.5" cy="8.5" r="2.5" />
                <circle cx="19.5" cy="8.5" r="2.5" />
                <circle cx="24" cy="12" r="2.4" />
              </svg>
            )}
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C21836]/40 bg-[#4A001F]/70 px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#FFF0E5]/90">
          Chapter VI • Our Little Memory Wall
        </span>

        <h2 className="text-center font-serif text-3xl sm:text-5xl font-semibold text-[#FFF0E5] text-glow-red">
          {title}
        </h2>
        <p className="mt-2 max-w-2xl text-center text-sm sm:text-base text-[#D98A9B]">
          {subtitle}
        </p>

        {/* Balanced Masonry Polaroid Wall (full-width, full-height, zero clipping) */}
        <div className="mt-10 flex w-full items-start justify-center gap-6 sm:gap-8">
          {columns.map((col, colIdx) => (
            <div key={colIdx} className="flex flex-1 flex-col gap-9 min-w-0">
              {col.map(({ item, originalIndex }) => {
                const hasValidPhoto = Boolean(item.imageUrl) && !brokenImages[item.id];
                const subtleTilt = Math.max(-2.2, Math.min(2.2, item.rotation || 0));

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 20, rotate: subtleTilt }}
                    animate={{ opacity: 1, y: 0, rotate: subtleTilt }}
                    whileHover={{
                      y: -6,
                      rotate: 0,
                      transition: { duration: 0.22 },
                    }}
                    transition={{ delay: originalIndex * 0.05, duration: 0.45 }}
                    onClick={() => hasValidPhoto && setLightboxItem(item)}
                    className={`group relative mx-auto w-full max-w-[380px] rounded-sm bg-[#FFF0E5] p-3 pb-4 sm:p-3.5 sm:pb-5 text-[#1B0810] shadow-[0_22px_45px_rgba(0,0,0,0.65)] transition-shadow hover:shadow-[0_28px_60px_rgba(176,0,32,0.45)] ${
                      hasValidPhoto ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    {/* Decorative crimson washi tape */}
                    <div
                      className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-20 -translate-x-1/2 -rotate-2 rounded-[2px] opacity-85 shadow-sm"
                      style={{
                        background:
                          originalIndex % 2 === 0
                            ? 'rgba(139, 0, 0, 0.8)'
                            : 'rgba(194, 24, 54, 0.74)',
                      }}
                    />

                    {/* Full-size Photo Frame (no cropping, crisp native resolution) */}
                    <div className="relative w-full overflow-hidden rounded-[2px] bg-[#18070E]">
                      {hasValidPhoto ? (
                        <img
                          src={item.imageUrl}
                          alt={item.caption}
                          decoding="async"
                          onLoad={(e) => {
                            const { naturalWidth, naturalHeight } = e.currentTarget;
                            if (naturalWidth > 0 && naturalHeight > 0) {
                              const nextRatio = naturalHeight / naturalWidth;
                              setRatios((prev) =>
                                prev[item.id] === nextRatio
                                  ? prev
                                  : { ...prev, [item.id]: nextRatio }
                              );
                            }
                          }}
                          onError={() =>
                            setBrokenImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="block h-auto w-full"
                        />
                      ) : (
                        <IllustratedMemoryCard theme={item.theme} />
                      )}
                    </div>

                    {/* Handwritten Caption */}
                    <div className="mt-3 px-1 text-center">
                      <p className="font-hand text-xl sm:text-2xl leading-snug text-[#2B0815]">
                        {item.caption}
                      </p>
                      {item.date && (
                        <span className="mt-1 block text-[11px] uppercase tracking-widest text-[#8B0000]/75">
                          {item.date}
                        </span>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ))}
        </div>

        {/* Next Scene CTA */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={onNext}
          className="mt-12 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B0000] via-[#B00020] to-[#C21836] px-8 py-4 text-sm font-medium text-[#FFF0E5] shadow-[0_0_30px_rgba(176,0,32,0.55)] cursor-pointer"
        >
          <span>{nextLabel}</span>
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>

      {/* Full-Clarity Lightbox Preview Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[94dvh] w-auto max-w-[95vw] flex-col items-center rounded-md bg-[#FFF0E5] p-3 pb-4 sm:p-4 sm:pb-5 text-[#100609] shadow-2xl"
            >
              <button
                onClick={() => setLightboxItem(null)}
                aria-label="Close photo"
                className="absolute -top-3 -right-3 z-20 rounded-full bg-[#8B0000] p-2 text-[#FFF0E5] shadow-lg cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative flex items-center justify-center bg-[#100609]">
                {validItems.length > 1 && (
                  <button
                    onClick={() => stepLightbox(-1)}
                    aria-label="Previous photo"
                    className="absolute left-2 z-10 rounded-full bg-[#100609]/75 p-2 text-[#FFF0E5] backdrop-blur-sm transition hover:bg-[#8B0000] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                )}

                <img
                  src={lightboxItem.imageUrl}
                  alt={lightboxItem.caption}
                  className="block max-h-[76dvh] w-auto max-w-[88vw] sm:max-w-[78vw] rounded-sm object-contain"
                />

                {validItems.length > 1 && (
                  <button
                    onClick={() => stepLightbox(1)}
                    aria-label="Next photo"
                    className="absolute right-2 z-10 rounded-full bg-[#100609]/75 p-2 text-[#FFF0E5] backdrop-blur-sm transition hover:bg-[#8B0000] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                )}
              </div>

              <p className="mt-3 text-center font-hand text-2xl text-[#2B0815]">
                {lightboxItem.caption}
              </p>
              {lightboxItem.date && (
                <p className="text-center text-xs uppercase tracking-widest text-[#8B0000]/75">
                  {lightboxItem.date}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
