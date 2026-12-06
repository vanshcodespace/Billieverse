import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

export default function SecretLetterScene({ config, onNext }) {
  const letterData = config.letter;

  const [stage, setStage] = useState('sealed'); // 'sealed' | 'opening' | 'opened'
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    soundEngine.playSparkleChime();
    setStage('opening');
    setTimeout(() => {
      setStage('opened');
    }, 950);
  };

  // Gradual handwritten paragraph reveal once opened
  useEffect(() => {
    if (stage !== 'opened') return;
    if (visibleParagraphs >= letterData.paragraphs.length + 2) return;

    const timer = setTimeout(() => {
      setVisibleParagraphs((v) => v + 1);
    }, 420);
    return () => clearTimeout(timer);
  }, [stage, visibleParagraphs, letterData.paragraphs.length]);

  const allRevealed = visibleParagraphs >= letterData.paragraphs.length + 1;

  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-burgundy-radial px-4 pt-20 pb-16">
      {/* Soft blur backdrop intensifies when letter opens */}
      <motion.div
        animate={{
          opacity: stage === 'opened' ? 1 : 0.25,
          backdropFilter: stage === 'opened' ? 'blur(14px)' : 'blur(0px)',
        }}
        transition={{ duration: 0.8 }}
        className="pointer-events-none fixed inset-0 z-0 bg-[#0D0307]/65"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center">
        <AnimatePresence mode="wait">
          {stage !== 'opened' ? (
            <motion.div
              key="envelope-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -20 }}
              transition={{ duration: 0.6 }}
              className="flex w-full flex-col items-center text-center"
            >
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C21836]/40 bg-[#4A001F]/70 px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#FFF0E5]/90">
                Chapter VII • The Secret Letter
              </span>

              <h2 className="max-w-xl font-serif text-2xl sm:text-4xl font-semibold italic text-[#FFF0E5] text-glow-cream leading-snug">
                “{letterData.prompt}”
              </h2>

              {/* Elegant Blood-Red Envelope with Golden Wax Seal */}
              <div className="relative mt-8 mb-7 sm:mt-10 sm:mb-8 w-full max-w-[295px] sm:max-w-[390px]">
                <motion.div
                  whileHover={stage === 'sealed' ? { y: -6, scale: 1.015 } : {}}
                  onClick={handleOpenEnvelope}
                  className="relative mx-auto aspect-[1.45/1] w-full cursor-pointer select-none"
                  style={{ perspective: '1000px' }}
                >
                  {/* Cream letter peeking out during opening */}
                  <motion.div
                    initial={{ y: 12 }}
                    animate={stage === 'opening' ? { y: -76 } : { y: 12 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="paper-cream absolute inset-x-4 top-3 bottom-3 z-10 flex items-start justify-center rounded-md border border-[#D98A9B]/40 pt-5 shadow-md"
                  >
                    <span className="font-hand text-2xl text-[#8B0000]">
                      {letterData.greeting}
                    </span>
                  </motion.div>

                  {/* Envelope back body */}
                  <div className="absolute inset-0 rounded-xl border border-[#D98A9B]/25 bg-gradient-to-br from-[#680016] via-[#8B0000] to-[#4A001F] shadow-[0_26px_60px_rgba(0,0,0,0.75)]" />

                  {/* Envelope bottom & side folds */}
                  <svg
                    viewBox="0 0 360 248"
                    className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                  >
                    <path d="M0 0 L180 132 L360 0 L360 248 L0 248 Z" fill="#780019" />
                    <path
                      d="M0 248 L180 116 L360 248 Z"
                      fill="#8B0000"
                      stroke="rgba(255,240,229,0.14)"
                      strokeWidth="1"
                    />
                    <path d="M0 0 L180 132 L0 248 Z" fill="#690015" opacity="0.9" />
                    <path d="M360 0 L180 132 L360 248 Z" fill="#620013" opacity="0.9" />
                  </svg>

                  {/* Top Animated Flap */}
                  <motion.div
                    initial={{ rotateX: 0 }}
                    animate={stage === 'opening' ? { rotateX: 180 } : { rotateX: 0 }}
                    transition={{ duration: 0.65, ease: 'easeInOut' }}
                    style={{ transformOrigin: 'top center', transformStyle: 'preserve-3d' }}
                    className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[56%]"
                  >
                    <svg viewBox="0 0 360 138" className="h-full w-full drop-shadow-md">
                      <path
                        d="M0 0 L360 0 L180 136 Z"
                        fill="#9B001D"
                        stroke="rgba(230,193,122,0.3)"
                        strokeWidth="1.2"
                      />
                    </svg>
                  </motion.div>

                  {/* Golden Wax Seal */}
                  <motion.div
                    animate={
                      stage === 'opening'
                        ? { scale: 0, opacity: 0, rotate: 25 }
                        : { scale: [1, 1.06, 1] }
                    }
                    transition={
                      stage === 'opening'
                        ? { duration: 0.35 }
                        : { duration: 2.6, repeat: Infinity }
                    }
                    className="absolute left-1/2 top-[49%] z-40 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#FFF0E5]/40 shadow-[0_6px_22px_rgba(0,0,0,0.65)]"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 28%, #FCE6A6 0%, #D4A94E 55%, #967022 100%)',
                    }}
                  >
                    <Heart className="h-6 w-6 fill-[#8B0000] text-[#8B0000]" />
                  </motion.div>
                </motion.div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleOpenEnvelope}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6C17A]/40 bg-gradient-to-r from-[#8B0000] via-[#B00020] to-[#C21836] px-8 py-4 text-sm sm:text-base font-medium text-[#FFF0E5] shadow-[0_0_32px_rgba(176,0,32,0.6)] cursor-pointer"
              >
                <span>{letterData.buttonLabel}</span>
              </motion.button>
            </motion.div>
          ) : (
            /* Cream-Coloured Handwritten Letter */
            <motion.div
              key="letter-paper"
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="paper-cream relative w-full rounded-2xl border border-[#D98A9B]/45 p-6 sm:p-10 text-[#2A0B14] shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
            >
              {/* Subtle crimson inner frame */}
              <div className="pointer-events-none absolute inset-3 rounded-xl border border-[#8B0000]/15" />

              <div className="mb-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#8B0000]/75">
                  <Sparkles className="h-3.5 w-3.5 text-[#B00020]" />
                  For {config.person.realName} • {config.person.age}rd Birthday
                </span>
              </div>

              <div className="relative z-10 space-y-3.5 sm:space-y-4 font-hand text-xl sm:text-[27px] leading-relaxed text-[#2C0913]">
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-semibold text-[#8B0000]"
                >
                  {letterData.greeting}
                </motion.p>

                {letterData.paragraphs.map((para, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={
                      idx < visibleParagraphs
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 8 }
                    }
                    transition={{ duration: 0.55 }}
                  >
                    {para}
                  </motion.p>
                ))}

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={allRevealed ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="pt-3 text-[#8B0000]"
                >
                  <p>{letterData.closing}</p>
                  <p className="font-semibold">{letterData.signature}</p>
                </motion.div>
              </div>

              {/* Bottom Controls */}
              <div className="relative z-10 mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#8B0000]/15 pt-5">
                {!allRevealed ? (
                  <button
                    onClick={() => setVisibleParagraphs(99)}
                    className="text-xs text-[#8B0000]/75 underline underline-offset-4 hover:text-[#8B0000] cursor-pointer"
                  >
                    Reveal full letter
                  </button>
                ) : (
                  <span className="text-xs text-[#8B0000]/65">
                    Sealed with crimson & gratitude ❤️
                  </span>
                )}

                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={onNext}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8B0000] via-[#B00020] to-[#C21836] px-7 py-3 text-sm font-sans font-medium text-[#FFF0E5] shadow-[0_8px_24px_rgba(139,0,0,0.4)] cursor-pointer"
                >
                  <span>{letterData.nextLabel}</span>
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
