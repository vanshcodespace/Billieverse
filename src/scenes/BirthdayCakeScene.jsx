import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Flame, Sparkles } from 'lucide-react';
import ConfettiBurst from '../components/ConfettiBurst';
import { soundEngine } from '../utils/soundEngine';

export default function BirthdayCakeScene({ config, onNext }) {
  const {
    heading,
    subtext,
    wishButtonLabel,
    afterWishTitle,
    afterWishMessage,
    nextLabel,
  } = config.cake;

  const [litCount, setLitCount] = useState(0);
  const [wishMade, setWishMade] = useState(false);
  const [showBurst, setShowBurst] = useState(false);

  // 23 mini candles distributed cleanly around the "23" topper across top & middle tiers
  const candlePositions = useMemo(() => {
    const leftTop = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: 98 + i * 15,
      y: 135,
      h: 22 + (i % 2) * 3,
    }));
    const rightTop = Array.from({ length: 5 }, (_, i) => ({
      id: i + 5,
      x: 202 + i * 15,
      y: 135,
      h: 22 + ((i + 1) % 2) * 3,
    }));
    const midRow = Array.from({ length: 13 }, (_, i) => ({
      id: i + 10,
      x: 66 + i * 19,
      y: 200,
      h: 19 + (i % 2) * 3,
    }));
    return [...leftTop, ...rightTop, ...midRow];
  }, []);

  const floatingHearts = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: `${6 + ((i * 7) % 88)}%`,
        delay: (i % 5) * 0.7,
        duration: 5.5 + (i % 4) * 1.1,
        size: 14 + (i % 3) * 5,
      })),
    []
  );

  // Light all 23 candles sequentially after cake enters
  useEffect(() => {
    if (wishMade) return;
    if (litCount >= 23) return;
    const timer = setTimeout(() => {
      setLitCount((c) => c + 1);
    }, 90);
    return () => clearTimeout(timer);
  }, [litCount, wishMade]);

  const handleMakeWish = () => {
    if (wishMade) return;
    setWishMade(true);
    setShowBurst(true);
    soundEngine.playSparkleChime();
    setTimeout(() => setShowBurst(false), 2400);
  };

  const handleRelight = () => {
    setWishMade(false);
    setLitCount(0);
  };

  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-burgundy-radial px-4 pt-20 pb-14">
      <ConfettiBurst active={showBurst} count={56} originX="50%" originY="44%" spread={360} />

      {/* Gentle floating crimson hearts */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {floatingHearts.map((h) => (
          <motion.div
            key={h.id}
            className="absolute -bottom-8"
            style={{ left: h.left }}
            animate={{
              y: ['0vh', '-105vh'],
              opacity: [0, 0.75, 0.7, 0],
              x: [0, h.id % 2 === 0 ? 18 : -18, 0],
            }}
            transition={{
              duration: h.duration,
              delay: h.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <svg width={h.size} height={h.size} viewBox="0 0 24 24" fill={h.id % 2 === 0 ? '#C21836' : '#8B0000'}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <motion.span
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C21836]/40 bg-[#4A001F]/70 px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#FFF0E5]/90"
        >
          Chapter III • The Birthday Celebration
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="font-serif text-[26px] sm:text-5xl font-semibold text-[#FFF0E5] text-glow-red"
        >
          {heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-2 max-w-xl text-xs sm:text-base text-[#D98A9B]"
        >
          {subtext}
        </motion.p>

        {/* Bespoke Blood-Red & Cream 23rd Birthday Cake */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative my-3 sm:my-5 w-full max-w-[300px] sm:max-w-[390px]"
        >
          {/* Ambient candlelight glow */}
          <motion.div
            animate={{
              opacity: wishMade ? 0.12 : 0.72,
              scale: wishMade ? 0.85 : [0.98, 1.06, 0.98],
            }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="pointer-events-none absolute left-1/2 top-8 h-48 w-64 -translate-x-1/2 rounded-full blur-[70px]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,205,120,0.48) 0%, rgba(194,24,54,0.35) 55%, transparent 80%)',
            }}
          />

          <svg viewBox="0 -26 360 356" className="w-full h-auto drop-shadow-[0_24px_40px_rgba(0,0,0,0.65)]">
            <defs>
              <linearGradient id="topperGold" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF7E8" />
                <stop offset="55%" stopColor="#F3D58D" />
                <stop offset="100%" stopColor="#D4A94E" />
              </linearGradient>
              <linearGradient id="cakeVelvetDark" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#5C0018" />
                <stop offset="45%" stopColor="#8B0000" />
                <stop offset="100%" stopColor="#4A001F" />
              </linearGradient>
              <linearGradient id="cakeVelvetLight" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8B0000" />
                <stop offset="50%" stopColor="#B00020" />
                <stop offset="100%" stopColor="#6D0019" />
              </linearGradient>
              <linearGradient id="creamIcing" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFF7F2" />
                <stop offset="100%" stopColor="#F5DCD0" />
              </linearGradient>
              <linearGradient id="goldStand" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9E7B38" />
                <stop offset="50%" stopColor="#F3D58D" />
                <stop offset="100%" stopColor="#9E7B38" />
              </linearGradient>
            </defs>

            {/* Pedestal Stand */}
            <ellipse cx="180" cy="306" rx="138" ry="13" fill="url(#goldStand)" opacity="0.9" />
            <rect x="164" y="274" width="32" height="32" rx="4" fill="url(#goldStand)" />
            <ellipse cx="180" cy="276" rx="150" ry="16" fill="#2A0913" stroke="#E6C17A" strokeWidth="2.5" />

            {/* Bottom Cake Tier */}
            <rect x="52" y="202" width="256" height="72" rx="14" fill="url(#cakeVelvetDark)" />
            {/* Cream Frosting Drips on Bottom Tier */}
            <path
              d="M52 206 Q70 226 88 208 Q106 232 124 209 Q142 228 160 208 Q180 234 200 208 Q220 230 238 209 Q256 232 274 208 Q292 224 308 206 L308 200 L52 200 Z"
              fill="url(#creamIcing)"
            />
            {/* Cream Piping Dots Bottom */}
            {Array.from({ length: 13 }, (_, i) => (
              <circle key={i} cx={66 + i * 19} cy={270} r="5.5" fill="#FFF0E5" />
            ))}

            {/* Top Cake Tier */}
            <rect x="86" y="136" width="188" height="66" rx="12" fill="url(#cakeVelvetLight)" />
            {/* Cream Frosting Drips on Top Tier */}
            <path
              d="M86 140 Q104 158 122 141 Q140 163 158 142 Q180 165 202 142 Q222 162 240 142 Q256 156 274 140 L274 134 L86 134 Z"
              fill="url(#creamIcing)"
            />
            {/* Little heart decorations on cake body */}
            {[112, 180, 248].map((hx, idx) => (
              <path
                key={idx}
                d={`M${hx} 245 C${hx} 241, ${hx - 6} 239, ${hx - 6} 244 C${hx - 6} 248, ${hx} 252, ${hx} 252 C${hx} 252, ${hx + 6} 248, ${hx + 6} 244 C${hx + 6} 239, ${hx} 241, ${hx} 245 Z`}
                fill="#FFF0E5"
                opacity="0.88"
              />
            ))}

            {/* Prominent "23" Golden-Crimson Topper positioned cleanly above all candles */}
            <g transform="translate(180, 46)">
              {/* Slim topper sticks passing cleanly through center gap */}
              <line x1="-10" y1="18" x2="-10" y2="90" stroke="#E6C17A" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="10" y1="18" x2="10" y2="90" stroke="#E6C17A" strokeWidth="2.4" strokeLinecap="round" />
              <text
                x="0"
                y="18"
                textAnchor="middle"
                fill="url(#topperGold)"
                stroke="#8B0000"
                strokeWidth="2.5"
                paintOrder="stroke"
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  fontSize: '58px',
                  fontWeight: 700,
                  filter: 'drop-shadow(0 4px 12px rgba(194,24,54,0.65))',
                }}
              >
                23
              </text>
            </g>

            {/* 23 Animated Candles */}
            {candlePositions.map((c, idx) => {
              const isLit = !wishMade && idx < litCount;
              return (
                <g key={c.id}>
                  {/* Candle body */}
                  <rect
                    x={c.x - 2.4}
                    y={c.y - c.h}
                    width="4.8"
                    height={c.h}
                    rx="2"
                    fill={idx % 2 === 0 ? '#FFF0E5' : '#D98A9B'}
                  />
                  {/* Wick */}
                  <line
                    x1={c.x}
                    y1={c.y - c.h}
                    x2={c.x}
                    y2={c.y - c.h - 4}
                    stroke="#2B1119"
                    strokeWidth="1.2"
                  />

                  {/* Flame when lit */}
                  {isLit && (
                    <g style={{ transformOrigin: `${c.x}px ${c.y - c.h - 4}px` }} className="animate-flame">
                      <ellipse
                        cx={c.x}
                        cy={c.y - c.h - 9}
                        rx="4.2"
                        ry="6.8"
                        fill="#FF9E2C"
                        opacity="0.92"
                      />
                      <ellipse
                        cx={c.x}
                        cy={c.y - c.h - 8}
                        rx="2"
                        ry="4"
                        fill="#FFF7D6"
                      />
                    </g>
                  )}

                  {/* Gentle smoke curl after wishing */}
                  {wishMade && (
                    <motion.path
                      d={`M${c.x} ${c.y - c.h - 5} Q${c.x + (idx % 2 === 0 ? 4 : -4)} ${c.y - c.h - 14} ${c.x} ${c.y - c.h - 24}`}
                      stroke="#FFF0E5"
                      strokeOpacity="0.45"
                      strokeWidth="1.4"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ opacity: 0.7, y: 2 }}
                      animate={{ opacity: [0.65, 0.35, 0], y: -14 }}
                      transition={{ duration: 2.2, delay: (idx % 5) * 0.1 }}
                    />
                  )}
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* Interactive Wish Button / Post-Wish Celebration */}
        <AnimatePresence mode="wait">
          {!wishMade ? (
            <motion.div
              key="wish-cta"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center gap-3"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleMakeWish}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#E6C17A]/45 bg-gradient-to-r from-[#8B0000] via-[#B00020] to-[#C21836] px-8 py-4 text-base font-medium text-[#FFF0E5] shadow-[0_0_32px_rgba(194,24,54,0.65)] transition hover:shadow-[0_0_46px_rgba(230,193,122,0.55)] cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#E6C17A]" />
                <span>{wishButtonLabel}</span>
              </motion.button>
              <span className="text-xs text-[#D98A9B]/75">
                {litCount}/23 candles glowing
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="after-wish"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="card-glass-burgundy flex max-w-lg flex-col items-center rounded-3xl p-6 text-center"
            >
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#FFF0E5] text-glow-cream">
                {afterWishTitle}
              </p>
              <p className="mt-2 text-sm sm:text-base text-[#FFF0E5]/85 leading-relaxed">
                {afterWishMessage}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleRelight}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#D98A9B]/30 bg-[#4A001F]/60 px-4 py-2.5 text-xs text-[#FFF0E5]/85 transition hover:border-[#C21836] cursor-pointer"
                >
                  <Flame className="h-3.5 w-3.5 text-[#E6C17A]" />
                  Re-light Candles
                </button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onNext}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B0000] to-[#C21836] px-6 py-3 text-sm font-medium text-[#FFF0E5] shadow-[0_0_24px_rgba(194,24,54,0.55)] cursor-pointer"
                >
                  <span>{nextLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
