import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Renders subtle twinkling stars and drifting crimson rose petals across scenes.
 */
export default function AmbientBackdrop({
  showPetals = true,
  starCount = 34,
  petalCount = 12,
  intensity = 'normal',
}) {
  const stars = useMemo(
    () =>
      Array.from({ length: starCount }, (_, i) => ({
        id: i,
        left: `${(i * 37 + 13) % 100}%`,
        top: `${(i * 53 + 7) % 100}%`,
        size: (i % 3) + 1.5,
        duration: 2.6 + (i % 5) * 0.7,
        delay: (i % 7) * 0.4,
        color:
          i % 4 === 0
            ? '#FFF0E5'
            : i % 3 === 0
            ? '#D98A9B'
            : '#C21836',
      })),
    [starCount]
  );

  const petals = useMemo(
    () =>
      Array.from({ length: petalCount }, (_, i) => ({
        id: i,
        left: `${(i * 19 + 5) % 96}%`,
        duration: 11 + (i % 5) * 2.4,
        delay: (i % 6) * 1.6,
        size: 10 + (i % 4) * 3,
        drift: (i % 2 === 0 ? 1 : -1) * (25 + (i % 4) * 15),
        rotateEnd: (i % 2 === 0 ? 1 : -1) * (180 + (i % 3) * 90),
        color: i % 3 === 0 ? '#8B0000' : i % 2 === 0 ? '#B00020' : '#C21836',
      })),
    [petalCount]
  );

  const glowOpacity = intensity === 'subtle' ? 'opacity-35' : 'opacity-65';

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Ambient burgundy & blood-red radial glow */}
      <div
        className={`absolute -top-32 left-1/2 -translate-x-1/2 w-[110vw] max-w-[900px] h-[520px] rounded-full blur-[120px] ${glowOpacity}`}
        style={{
          background:
            'radial-gradient(circle, rgba(139,0,0,0.38) 0%, rgba(74,0,31,0.28) 50%, transparent 75%)',
        }}
      />

      {/* Twinkling stars */}
      {stars.map((star) => (
        <motion.span
          key={star.id}
          className="absolute rounded-full"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            backgroundColor: star.color,
            boxShadow: `0 0 ${star.size * 3}px ${star.color}`,
          }}
          animate={{
            opacity: [0.15, 0.95, 0.25],
            scale: [0.85, 1.3, 0.9],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Drifting rose petals */}
      {showPetals &&
        petals.map((petal) => (
          <motion.div
            key={petal.id}
            className="absolute -top-8"
            style={{ left: petal.left }}
            animate={{
              y: ['0vh', '110vh'],
              x: [0, petal.drift, -petal.drift * 0.5, petal.drift * 0.4],
              rotate: [0, petal.rotateEnd],
              opacity: [0, 0.75, 0.7, 0],
            }}
            transition={{
              duration: petal.duration,
              delay: petal.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <svg
              width={petal.size}
              height={petal.size * 1.25}
              viewBox="0 0 20 26"
              fill="none"
            >
              <path
                d="M10 1C15 5 19 11 17 18C15.5 23 11.5 25 10 25C8.5 25 4.5 23 3 18C1 11 5 5 10 1Z"
                fill={petal.color}
                fillOpacity="0.72"
              />
            </svg>
          </motion.div>
        ))}
    </div>
  );
}
