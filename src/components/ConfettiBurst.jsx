import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const COLORS = ['#8B0000', '#B00020', '#C21836', '#FFF0E5', '#D98A9B', '#E6C17A'];

/**
 * Reusable localized or full-screen celebratory confetti + heart burst.
 */
export default function ConfettiBurst({
  active = false,
  count = 42,
  originX = '50%',
  originY = '45%',
  spread = 320,
}) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const angle = (Math.PI * 2 * i) / count + (i % 3) * 0.2;
        const distance = 65 + ((i * 47) % spread);
        return {
          id: i,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance - 50,
          rotate: ((i * 73) % 540) - 270,
          color: COLORS[i % COLORS.length],
          isHeart: i % 4 === 0,
          size: 7 + (i % 6),
          duration: 1.15 + (i % 5) * 0.22,
        };
      }),
    [count, spread]
  );

  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="absolute"
          style={{
            left: originX,
            top: originY,
          }}
          initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
          animate={{
            x: p.dx,
            y: p.dy + 130,
            scale: [0.3, 1.15, 0.8],
            opacity: [1, 1, 0],
            rotate: p.rotate,
          }}
          transition={{
            duration: p.duration,
            ease: [0.16, 1, 0.3, 1],
          }}
        >
          {p.isHeart ? (
            <svg width={p.size + 4} height={p.size + 4} viewBox="0 0 24 24" fill={p.color}>
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <span
              className="block rounded-sm"
              style={{
                width: p.size,
                height: p.size * 0.6,
                backgroundColor: p.color,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
