import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function OpeningScene({ config, onStartMusic, onEnter }) {
  const { lines, subtitle, ctaLabel } = config.opening;

  const [starsVisible, setStarsVisible] = useState(false);
  const [heartVisible, setHeartVisible] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [completedLines, setCompletedLines] = useState([]);
  const [showCTA, setShowCTA] = useState(false);
  const [transitionHearts, setTransitionHearts] = useState(false);

  const stars = useMemo(
    () =>
      Array.from({ length: 56 }, (_, i) => ({
        id: i,
        left: `${(i * 41 + 9) % 98}%`,
        top: `${(i * 29 + 5) % 96}%`,
        size: (i % 3) + 1.5,
        delay: (i % 10) * 0.22,
        duration: 2.2 + (i % 4) * 0.65,
      })),
    []
  );

  const burstHearts = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${4 + ((i * 33) % 92)}%`,
        size: 16 + (i % 5) * 6,
        delay: (i % 6) * 0.06,
        duration: 1.2 + (i % 4) * 0.25,
        color: i % 3 === 0 ? '#8B0000' : i % 2 === 0 ? '#C21836' : '#D98A9B',
      })),
    []
  );

  // Initial dark pause -> stars -> glowing heart -> typewriter lines
  useEffect(() => {
    const t1 = setTimeout(() => setStarsVisible(true), 450);
    const t2 = setTimeout(() => setHeartVisible(true), 1200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  useEffect(() => {
    if (!heartVisible) return;
    if (lineIndex >= lines.length) {
      const doneTimer = setTimeout(() => setShowCTA(true), 500);
      return () => clearTimeout(doneTimer);
    }

    const currentText = lines[lineIndex];
    if (charCount < currentText.length) {
      const charTimer = setTimeout(() => {
        setCharCount((c) => c + 1);
      }, 42);
      return () => clearTimeout(charTimer);
    }

    // Pause after completing each line
    const pauseMs = lineIndex === lines.length - 1 ? 650 : 950;
    const nextTimer = setTimeout(() => {
      setCompletedLines((prev) => [...prev, currentText]);
      setLineIndex((idx) => idx + 1);
      setCharCount(0);
    }, pauseMs);

    return () => clearTimeout(nextTimer);
  }, [heartVisible, lineIndex, charCount, lines]);

  const handleEnter = () => {
    if (transitionHearts) return;
    onStartMusic?.();
    setTransitionHearts(true);
    setTimeout(() => {
      onEnter();
    }, 850);
  };

  const handleFastForward = () => {
    if (showCTA) return;
    setStarsVisible(true);
    setHeartVisible(true);
    setCompletedLines(lines);
    setLineIndex(lines.length);
    setShowCTA(true);
  };

  return (
    <section
      onClick={handleFastForward}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#070204] px-5 py-12 text-center"
    >
      {/* Gradually appearing tiny red stars */}
      <AnimatePresence>
        {starsVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.8 }}
            className="pointer-events-none absolute inset-0"
          >
            {stars.map((s) => (
              <motion.span
                key={s.id}
                className="absolute rounded-full bg-[#C21836]"
                style={{
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                  boxShadow: '0 0 8px rgba(194,24,54,0.85)',
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0.15, 0.9, 0.25],
                  scale: [0.8, 1.25, 0.9],
                }}
                transition={{
                  delay: s.delay,
                  duration: s.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Deep ambient crimson aura behind heart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6 }}
        animate={heartVisible ? { opacity: 0.75, scale: 1 } : { opacity: 0 }}
        transition={{ duration: 1.5 }}
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(176,0,32,0.55) 0%, rgba(74,0,31,0.35) 55%, transparent 80%)',
        }}
      />

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        {/* Glowing red heart in centre */}
        <motion.div
          initial={{ opacity: 0, scale: 0.4 }}
          animate={heartVisible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8"
        >
          <svg
            className="animate-heart-glow h-16 w-16 sm:h-20 sm:w-20"
            viewBox="0 0 32 32"
            fill="none"
          >
            <defs>
              <linearGradient id="openingHeartGrad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#C21836" />
                <stop offset="55%" stopColor="#B00020" />
                <stop offset="100%" stopColor="#8B0000" />
              </linearGradient>
            </defs>
            <path
              d="M16 28.5C16 28.5 3.5 20.6 3.5 11.4C3.5 7.2 6.8 4 10.8 4C13.2 4 15.1 5.2 16 6.8C16.9 5.2 18.8 4 21.2 4C25.2 4 28.5 7.2 28.5 11.4C28.5 20.6 16 28.5 16 28.5Z"
              fill="url(#openingHeartGrad)"
              stroke="#FFF0E5"
              strokeOpacity="0.32"
              strokeWidth="0.7"
            />
          </svg>
        </motion.div>

        {/* Typewriter lines */}
        <div className="min-h-[150px] sm:min-h-[195px] space-y-3 sm:space-y-4">
          {completedLines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0.85 }}
              animate={{ opacity: 1 }}
              className={
                i === lines.length - 1
                  ? 'font-serif text-[26px] sm:text-5xl font-semibold tracking-wide text-[#FFF0E5] text-glow-red pt-1 sm:pt-2'
                  : 'font-serif text-lg sm:text-3xl italic text-[#FFF0E5]/90 leading-relaxed'
              }
            >
              {line}
            </motion.p>
          ))}

          {heartVisible && lineIndex < lines.length && (
            <p
              className={
                lineIndex === lines.length - 1
                  ? 'font-serif text-[26px] sm:text-5xl font-semibold tracking-wide text-[#FFF0E5] text-glow-red pt-1 sm:pt-2'
                  : 'font-serif text-lg sm:text-3xl italic text-[#FFF0E5]/90 leading-relaxed'
              }
            >
              {lines[lineIndex].slice(0, charCount)}
              <span className="ml-0.5 inline-block h-6 w-0.5 animate-pulse bg-[#C21836] align-middle" />
            </p>
          )}
        </div>

        {/* Subtitle & Enter Button */}
        <AnimatePresence>
          {showCTA && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              className="mt-6 flex flex-col items-center gap-6"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-sm sm:text-base tracking-wide text-[#D98A9B]">
                {subtitle}
              </p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleEnter}
                className="group relative overflow-hidden rounded-full border border-[#D98A9B]/40 bg-gradient-to-r from-[#8B0000] via-[#B00020] to-[#C21836] px-8 py-4 text-sm sm:text-base font-medium tracking-wide text-[#FFF0E5] shadow-[0_0_35px_rgba(176,0,32,0.55)] transition hover:shadow-[0_0_50px_rgba(194,24,54,0.8)] cursor-pointer"
              >
                <span className="relative z-10 flex items-center gap-2">
                  {ctaLabel}
                </span>
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {!showCTA && (
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-[#D98A9B]/35">
            Tap anywhere to reveal
          </p>
        )}
      </div>

      {/* Floating red hearts transition overlay */}
      <AnimatePresence>
        {transitionHearts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pointer-events-none fixed inset-0 z-50 overflow-hidden bg-[#100609]/40 backdrop-blur-[2px]"
          >
            {burstHearts.map((h) => (
              <motion.div
                key={h.id}
                className="absolute -bottom-10"
                style={{ left: h.left }}
                initial={{ y: 0, opacity: 0, scale: 0.6 }}
                animate={{ y: '-115vh', opacity: [0, 1, 1, 0], scale: [0.7, 1.15, 1] }}
                transition={{ duration: h.duration, delay: h.delay, ease: 'easeOut' }}
              >
                <svg width={h.size} height={h.size} viewBox="0 0 24 24" fill={h.color}>
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
