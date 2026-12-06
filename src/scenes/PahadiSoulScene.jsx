import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function PahadiSoulScene({ config, onNext }) {
  const { title, text, subNote, hint, nextLabel } = config.pahadiSoul;
  const [shootingStars, setShootingStars] = useState([]);

  const skyStars = useMemo(
    () =>
      Array.from({ length: 48 }, (_, i) => ({
        id: i,
        left: `${(i * 31 + 4) % 97}%`,
        top: `${(i * 19 + 3) % 52}%`,
        size: (i % 3) + 1.2,
        delay: (i % 6) * 0.4,
        duration: 2.5 + (i % 4) * 0.8,
      })),
    []
  );

  // Warm glowing village windows nestled in the valley
  const villageLights = useMemo(
    () => [
      { x: 356, y: 408, w: 6, h: 6, delay: 0.1 },
      { x: 367, y: 408, w: 5, h: 6, delay: 0.7 },
      { x: 404, y: 416, w: 6, h: 5, delay: 0.4 },
      { x: 432, y: 402, w: 7, h: 6, delay: 1.1 },
      { x: 444, y: 403, w: 5, h: 5, delay: 0.2 },
      { x: 486, y: 418, w: 6, h: 6, delay: 0.9 },
      { x: 518, y: 412, w: 5, h: 5, delay: 0.3 },
      { x: 644, y: 408, w: 6, h: 6, delay: 0.8 },
      { x: 655, y: 409, w: 5, h: 5, delay: 0.2 },
      { x: 696, y: 402, w: 6, h: 6, delay: 1.0 },
      { x: 744, y: 410, w: 6, h: 5, delay: 0.4 },
      { x: 786, y: 404, w: 6, h: 6, delay: 1.2 },
      { x: 874, y: 414, w: 6, h: 5, delay: 0.6 },
      { x: 896, y: 406, w: 6, h: 6, delay: 1.3 },
      { x: 924, y: 416, w: 5, h: 5, delay: 0.5 },
    ],
    []
  );

  const handleSkyClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    const id = Date.now() + Math.random();
    soundEngine.playSparkleChime();
    setShootingStars((prev) => [...prev.slice(-4), { id, x: xPct, y: Math.min(yPct, 48) }]);
    setTimeout(() => {
      setShootingStars((prev) => prev.filter((s) => s.id !== id));
    }, 1300);
  };

  return (
    <section
      onClick={handleSkyClick}
      className="relative flex min-h-dvh w-full flex-col items-center justify-between overflow-hidden px-4 pt-20 pb-12 cursor-pointer"
      style={{
        background:
          'linear-gradient(180deg, #0E0514 0%, #2B082B 26%, #4A001F 52%, #8B0000 76%, #C21836 92%, #1A0710 100%)',
      }}
    >
      {/* Floating Twilight Stars */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {skyStars.map((s) => (
          <motion.span
            key={s.id}
            className="absolute rounded-full bg-[#FFF0E5]"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              boxShadow: '0 0 8px rgba(255,240,229,0.75)',
            }}
            animate={{ opacity: [0.2, 0.95, 0.3], scale: [0.85, 1.25, 0.9] }}
            transition={{ duration: s.duration, delay: s.delay, repeat: Infinity }}
          />
        ))}

        {/* Interactive Shooting Stars */}
        <AnimatePresence>
          {shootingStars.map((star) => (
            <motion.div
              key={star.id}
              initial={{ left: `${star.x}%`, top: `${star.y}%`, opacity: 1, scale: 0.7 }}
              animate={{
                left: `${star.x + 22}%`,
                top: `${star.y + 14}%`,
                opacity: [1, 1, 0],
                scale: [0.8, 1.15, 0.4],
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, ease: 'easeOut' }}
              className="absolute h-0.5 w-24 -rotate-[28deg] rounded-full bg-gradient-to-l from-[#FFF0E5] via-[#E6C17A] to-transparent shadow-[0_0_12px_#FFF0E5]"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Sunset Orb behind Himalayas */}
      <motion.div
        animate={{ scale: [1, 1.04, 1], opacity: [0.82, 0.95, 0.82] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[34%] left-1/2 -translate-x-1/2 h-52 w-52 sm:h-72 sm:w-72 rounded-full blur-[2px]"
        style={{
          background:
            'radial-gradient(circle, #FFF0E5 0%, #F4B393 26%, #C21836 62%, rgba(139,0,0,0) 76%)',
        }}
      />

      {/* Drifting Evening Mist */}
      <motion.div
        animate={{ x: ['-6%', '6%', '-6%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-[22%] left-0 right-0 h-28 bg-gradient-to-r from-transparent via-[#D98A9B]/18 to-transparent blur-2xl"
      />

      {/* Cinematic Himalayan Landscape SVG */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[46vh] min-h-[260px] sm:h-[62vh] sm:min-h-[340px]">
        <svg
          viewBox="0 0 1440 520"
          preserveAspectRatio="xMidYMax slice"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="farPeakGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6E2042" />
              <stop offset="100%" stopColor="#2A091B" />
            </linearGradient>
            <linearGradient id="midPeakGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4A001F" />
              <stop offset="100%" stopColor="#18050E" />
            </linearGradient>
            <linearGradient id="snowTint" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF0E5" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#D98A9B" stopOpacity="0.55" />
            </linearGradient>
          </defs>

          {/* Far Snow-Covered Himalayan Range */}
          <path
            d="M0 370 L110 230 L215 305 L350 155 L475 265 L610 120 L740 245 L890 108 L1045 250 L1175 152 L1315 270 L1440 190 L1440 520 L0 520 Z"
            fill="url(#farPeakGrad)"
          />
          {/* Snow Caps on Far Peaks */}
          <path
            d="M350 155 L312 204 L334 198 L354 218 L374 194 L394 202 Z
               M610 120 L558 184 L588 176 L612 202 L638 175 L664 186 Z
               M890 108 L836 178 L868 168 L892 195 L922 164 L948 178 Z
               M1175 152 L1132 204 L1158 198 L1178 214 L1202 195 L1220 206 Z"
            fill="url(#snowTint)"
          />

          {/* Mid-ground Mountain Ridge */}
          <path
            d="M0 410 L180 285 L340 355 L520 245 L710 355 L920 265 L1120 352 L1295 278 L1440 360 L1440 520 L0 520 Z"
            fill="url(#midPeakGrad)"
          />

          {/* Cozy Mountain Village Cottages nestled on ridge */}
          <g>
            {/* Left Village Cluster */}
            <polygon points="348,402 362,390 376,402" fill="#2A0B14" />
            <rect x="350" y="402" width="24" height="16" fill="#1E080F" />
            <polygon points="396,410 409,399 422,410" fill="#2A0B14" />
            <rect x="398" y="410" width="22" height="14" fill="#1E080F" />
            <polygon points="424,396 440,382 456,396" fill="#2A0B14" />
            <rect x="426" y="396" width="28" height="18" fill="#1E080F" />
            <polygon points="478,412 492,400 506,412" fill="#2A0B14" />
            <rect x="480" y="412" width="24" height="14" fill="#1E080F" />
            <polygon points="512,406 524,396 536,406" fill="#2A0B14" />
            <rect x="514" y="406" width="20" height="14" fill="#1E080F" />

            {/* Center Village Cluster (visible on mobile portrait too) */}
            <polygon points="636,402 652,389 668,402" fill="#2A0B14" />
            <rect x="638" y="402" width="28" height="16" fill="#1E080F" />
            <polygon points="688,396 702,384 716,396" fill="#2A0B14" />
            <rect x="690" y="396" width="24" height="18" fill="#1E080F" />
            <polygon points="736,404 750,392 764,404" fill="#2A0B14" />
            <rect x="738" y="404" width="24" height="16" fill="#1E080F" />
            <polygon points="778,398 792,386 806,398" fill="#2A0B14" />
            <rect x="780" y="398" width="24" height="16" fill="#1E080F" />

            {/* Right Village Cluster */}
            <polygon points="866,408 880,396 894,408" fill="#2A0B14" />
            <rect x="868" y="408" width="24" height="14" fill="#1E080F" />
            <polygon points="890,400 904,388 918,400" fill="#2A0B14" />
            <rect x="892" y="400" width="24" height="16" fill="#1E080F" />
            <polygon points="916,410 929,399 942,410" fill="#2A0B14" />
            <rect x="918" y="410" width="22" height="14" fill="#1E080F" />

            {/* Warm Glowing Village Windows */}
            {villageLights.map((win, idx) => (
              <motion.rect
                key={idx}
                x={win.x}
                y={win.y}
                width={win.w}
                height={win.h}
                rx="1"
                fill="#FFD17A"
                animate={{ opacity: [0.65, 1, 0.72] }}
                transition={{ duration: 2.2, delay: win.delay, repeat: Infinity }}
                style={{ filter: 'drop-shadow(0 0 6px #FFAE42)' }}
              />
            ))}
          </g>

          {/* Foreground Dark Valley & Pine Forest Silhouettes */}
          <path
            d="M0 442 Q260 404 540 436 T1040 426 T1440 442 L1440 520 L0 520 Z"
            fill="#100609"
          />

          {/* Layered Himalayan Deodar / Pine Trees */}
          {[
            { x: 45, y: 446, s: 1.1 },
            { x: 88, y: 450, s: 0.85 },
            { x: 138, y: 440, s: 1.2 },
            { x: 192, y: 448, s: 0.9 },
            { x: 245, y: 444, s: 1.05 },
            { x: 565, y: 448, s: 0.92 },
            { x: 602, y: 454, s: 0.78 },
            { x: 832, y: 452, s: 0.84 },
            { x: 868, y: 446, s: 0.96 },
            { x: 1120, y: 440, s: 1.15 },
            { x: 1175, y: 448, s: 0.92 },
            { x: 1230, y: 438, s: 1.25 },
            { x: 1292, y: 446, s: 1.0 },
            { x: 1352, y: 442, s: 1.18 },
            { x: 1405, y: 450, s: 0.88 },
          ].map((tree, idx) => (
            <g
              key={idx}
              transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`}
              fill="#0B0306"
            >
              <polygon points="0,-54 -15,-22 15,-22" />
              <polygon points="0,-38 -20,-4 20,-4" />
              <polygon points="0,-20 -25,18 25,18" />
              <rect x="-3" y="18" width="6" height="14" />
            </g>
          ))}
        </svg>
      </div>

      {/* Narrative Content Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 mx-auto mt-2 max-w-2xl rounded-3xl border border-[#FFF0E5]/15 bg-[#100609]/62 p-6 text-center shadow-[0_24px_60px_rgba(0,0,0,0.65)] backdrop-blur-md sm:p-9 cursor-default"
      >
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D98A9B]/35 bg-[#4A001F]/65 px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#FFF0E5]/90">
          Chapter IV • The Pahadi Soul
        </span>

        <h2 className="font-serif text-[26px] sm:text-5xl font-semibold text-[#FFF0E5] text-glow-cream leading-tight">
          {title}
        </h2>

        <p className="mt-3 sm:mt-4 font-serif text-base sm:text-2xl italic text-[#FFF0E5]/90 leading-relaxed">
          “{text}”
        </p>

        <p className="mt-3 text-xs sm:text-sm text-[#D98A9B]/90 leading-relaxed">
          {subNote}
        </p>

        <div className="mt-6 flex flex-col items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNext}
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B0000] via-[#B00020] to-[#C21836] px-7 py-3.5 text-sm font-medium text-[#FFF0E5] shadow-[0_0_28px_rgba(194,24,54,0.55)] cursor-pointer"
          >
            <span>{nextLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>

          <span className="inline-flex items-center gap-1.5 text-xs text-[#FFF0E5]/65">
            <Sparkles className="h-3.5 w-3.5 text-[#E6C17A]" />
            {hint}
          </span>
        </div>
      </motion.div>

      <div className="h-28 sm:h-36" />
    </section>
  );
}
