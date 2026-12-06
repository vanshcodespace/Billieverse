import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';

const COLORS = ['#8B0000', '#B00020', '#C21836', '#D98A9B', '#FF4D6D', '#FFF0E5'];

function drawCanvasHeart(ctx, x, y, size, color, alpha, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(size / 22, size / 22);
  ctx.globalAlpha = alpha;
  ctx.shadowColor = color;
  ctx.shadowBlur = size * 0.7;
  ctx.fillStyle = color;

  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(-11, -4, -15, 11, 0, 20);
  ctx.bezierCurveTo(15, 11, 11, -4, 0, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function FinalSurpriseScene({ config, onReplay }) {
  const canvasRef = useRef(null);
  const { headline, subheadline, note, replayLabel } = config.finalSurprise;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // 220 glowing floating hearts at different depths
    const count = w < 640 ? 150 : 220;
    const hearts = Array.from({ length: count }, (_, i) => {
      const depth = 0.35 + Math.random() * 0.9;
      return {
        x: Math.random() * w,
        y: Math.random() * (h + 160),
        size: (7 + Math.random() * 14) * depth,
        vy: (0.45 + Math.random() * 0.95) * depth,
        swayAmp: 0.4 + Math.random() * 0.9,
        swayFreq: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2,
        rot: (Math.random() - 0.5) * 0.45,
        alpha: Math.min(0.95, 0.25 + depth * 0.55),
        color: COLORS[i % (COLORS.length - (i % 6 === 0 ? 0 : 1))],
      };
    });

    let rafId = 0;
    let frame = 0;

    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < hearts.length; i += 1) {
        const item = hearts[i];
        item.y -= item.vy;
        item.x += Math.sin(frame * item.swayFreq + item.phase) * item.swayAmp;

        if (item.y < -40) {
          item.y = h + 30 + Math.random() * 40;
          item.x = Math.random() * w;
        }

        drawCanvasHeart(
          ctx,
          item.x,
          item.y,
          item.size,
          item.color,
          item.alpha,
          item.rot + Math.sin(frame * 0.015 + item.phase) * 0.12
        );
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-5 py-20 text-center"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, #4A001F 0%, #240411 48%, #100609 100%)',
      }}
    >
      {/* Hundreds of glowing red hearts floating upward */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
        aria-hidden="true"
      />

      {/* Central Soft Radial Vignette for Crisp Readability */}
      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center rounded-3xl border border-[#D98A9B]/20 bg-[#100609]/60 px-6 py-10 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-md sm:px-12 sm:py-14">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E6C17A]/35 bg-[#4A001F]/70 px-4 py-1.5 text-xs uppercase tracking-[0.22em] text-[#FFF0E5]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#E6C17A]" />
          <span>Chapter VIII • Forever Billieverse</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="font-serif text-2xl sm:text-5xl md:text-6xl font-semibold tracking-wide text-[#FFF0E5] text-glow-red leading-tight"
        >
          {headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mt-5 sm:mt-6 font-serif text-3xl sm:text-6xl font-bold text-[#FFF0E5] text-glow-cream"
        >
          {subheadline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="mt-4 max-w-xl text-sm sm:text-base text-[#D98A9B] leading-relaxed"
        >
          {note}
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.7 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          onClick={onReplay}
          className="mt-9 inline-flex items-center gap-2.5 rounded-full border border-[#D98A9B]/40 bg-gradient-to-r from-[#8B0000] via-[#B00020] to-[#C21836] px-8 py-4 text-sm sm:text-base font-medium text-[#FFF0E5] shadow-[0_0_36px_rgba(194,24,54,0.65)] transition hover:shadow-[0_0_52px_rgba(194,24,54,0.9)] cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{replayLabel}</span>
        </motion.button>
      </div>
    </section>
  );
}
