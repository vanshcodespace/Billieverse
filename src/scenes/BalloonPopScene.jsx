import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, PartyPopper } from 'lucide-react';
import ConfettiBurst from '../components/ConfettiBurst';
import { soundEngine } from '../utils/soundEngine';

function BalloonSVG({ color, accent, textDark, index }) {
  return (
    <svg viewBox="0 0 110 155" className="w-20 sm:w-28 h-auto drop-shadow-[0_14px_22px_rgba(0,0,0,0.5)]">
      <defs>
        <radialGradient id={`balGrad-${index}`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#FFF0E5" stopOpacity="0.45" />
          <stop offset="32%" stopColor={color} />
          <stop offset="100%" stopColor="#1A040B" stopOpacity="0.95" />
        </radialGradient>
      </defs>

      {/* String */}
      <path
        d="M55 104 Q49 122 57 136 Q62 146 53 154"
        stroke="#D98A9B"
        strokeOpacity="0.6"
        strokeWidth="1.6"
        fill="none"
      />

      {/* Knot */}
      <polygon points="50,103 60,103 55,95" fill={color} />

      {/* Balloon body */}
      <ellipse
        cx="55"
        cy="52"
        rx="40"
        ry="47"
        fill={color}
      />
      <ellipse
        cx="55"
        cy="52"
        rx="40"
        ry="47"
        fill={`url(#balGrad-${index})`}
      />

      {/* Gloss highlight */}
      <ellipse
        cx="38"
        cy="33"
        rx="8"
        ry="15"
        transform="rotate(-20 38 33)"
        fill="#FFFFFF"
        fillOpacity="0.28"
      />

      {/* Balloon number badge */}
      <circle cx="55" cy="54" r="14" fill={accent} fillOpacity="0.24" stroke={accent} strokeOpacity="0.55" strokeWidth="1" />
      <text
        x="55"
        y="59"
        textAnchor="middle"
        fill={textDark ? '#4A001F' : '#FFF0E5'}
        style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', fontWeight: 700 }}
      >
        {index + 1}
      </text>
    </svg>
  );
}

export default function BalloonPopScene({ config, onNext }) {
  const { title, subtitle, allPoppedMessage, nextLabel, items } = config.balloons;

  const [poppedIds, setPoppedIds] = useState([]);
  const [activeBalloon, setActiveBalloon] = useState(null);
  const [burstOrigin, setBurstOrigin] = useState({ x: '50%', y: '45%', key: 0 });

  const allPopped = poppedIds.length === items.length;

  const handlePop = (balloon, event) => {
    if (poppedIds.includes(balloon.id)) {
      setActiveBalloon(balloon);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = `${rect.left + rect.width / 2}px`;
    const y = `${rect.top + rect.height / 2}px`;

    soundEngine.playBalloonPop();
    setBurstOrigin((prev) => ({ x, y, key: prev.key + 1 }));
    setPoppedIds((prev) => [...prev, balloon.id]);
    setActiveBalloon(balloon);
  };

  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-burgundy-radial px-4 pt-20 pb-16">
      {burstOrigin.key > 0 && (
        <ConfettiBurst
          key={burstOrigin.key}
          active
          count={32}
          originX={burstOrigin.x}
          originY={burstOrigin.y}
          spread={230}
        />
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C21836]/40 bg-[#4A001F]/70 px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#FFF0E5]/90">
          Chapter V • Pop the Balloons
        </span>

        <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#FFF0E5] text-glow-red">
          {title}
        </h2>
        <p className="mt-2 max-w-xl text-sm sm:text-base text-[#D98A9B]">{subtitle}</p>

        {/* Progress Counter */}
        <div className="mt-4 flex items-center gap-3 rounded-full border border-[#D98A9B]/25 bg-[#100609]/70 px-4 py-2 text-xs text-[#FFF0E5]">
          <PartyPopper className="h-4 w-4 text-[#C21836]" />
          <span>
            Popped <strong>{poppedIds.length}</strong> of <strong>{items.length}</strong> wishes
          </span>
          <div className="h-2 w-24 overflow-hidden rounded-full bg-[#4A001F]">
            <motion.div
              className="h-full bg-gradient-to-r from-[#8B0000] to-[#C21836]"
              animate={{ width: `${(poppedIds.length / items.length) * 100}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </div>

        {/* 7 Floating Balloons */}
        <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-7">
          {items.map((balloon, idx) => {
            const isPopped = poppedIds.includes(balloon.id);
            const isSelected = activeBalloon?.id === balloon.id;

            return (
              <div key={balloon.id} className="relative flex flex-col items-center">
                {!isPopped ? (
                  <motion.button
                    onClick={(e) => handlePop(balloon, e)}
                    animate={{
                      y: [0, -12 - (idx % 3) * 4, 0],
                      rotate: [idx % 2 === 0 ? -2.5 : 2.5, idx % 2 === 0 ? 2.5 : -2.5, idx % 2 === 0 ? -2.5 : 2.5],
                    }}
                    transition={{
                      duration: 3.1 + (idx % 4) * 0.45,
                      delay: idx * 0.18,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={`Pop balloon ${idx + 1}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    <BalloonSVG
                      color={balloon.color}
                      accent={balloon.accent}
                      textDark={balloon.textDark}
                      index={idx}
                    />
                  </motion.button>
                ) : (
                  <motion.button
                    initial={{ scale: 1.35, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    onClick={() => setActiveBalloon(balloon)}
                    className={`flex h-24 w-20 sm:h-32 sm:w-28 flex-col items-center justify-center rounded-2xl border p-2 text-center transition cursor-pointer ${
                      isSelected
                        ? 'border-[#C21836] bg-[#8B0000]/45 shadow-[0_0_24px_rgba(194,24,54,0.45)]'
                        : 'border-[#D98A9B]/25 bg-[#1B0810]/70 hover:border-[#C21836]/60'
                    }`}
                  >
                    <Sparkles className="mb-1.5 h-4 w-4 text-[#E6C17A]" />
                    <span className="font-serif text-sm font-semibold text-[#FFF0E5]">
                      {balloon.title}
                    </span>
                    <span className="mt-1 text-[10px] uppercase tracking-wider text-[#D98A9B]">
                      Tap to read
                    </span>
                  </motion.button>
                )}
              </div>
            );
          })}
        </div>

        {/* Revealed Message Card */}
        <div className="mt-7 min-h-[135px] w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {activeBalloon ? (
              <motion.div
                key={activeBalloon.id}
                initial={{ opacity: 0, y: 14, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.96 }}
                className="card-glass-burgundy rounded-3xl p-6 text-center"
              >
                <span className="text-xs uppercase tracking-[0.2em] text-[#E6C17A]">
                  {activeBalloon.title}
                </span>
                <p className="mt-2 font-serif text-xl sm:text-2xl italic text-[#FFF0E5] leading-relaxed">
                  “{activeBalloon.message}”
                </p>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex h-[110px] items-center justify-center rounded-3xl border border-dashed border-[#D98A9B]/25 bg-[#100609]/40 px-5 text-sm text-[#D98A9B]/80"
              >
                Tap any floating balloon to pop it and reveal a birthday wish 🎈
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* All Popped Surprise Reveal */}
        <AnimatePresence>
          {allPopped && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-7 flex flex-col items-center gap-4"
            >
              <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#FFF0E5] text-glow-cream">
                {allPoppedMessage}
              </p>

              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={onNext}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B0000] via-[#B00020] to-[#C21836] px-8 py-4 text-sm font-medium text-[#FFF0E5] shadow-[0_0_32px_rgba(194,24,54,0.6)] cursor-pointer"
              >
                <span>{nextLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
