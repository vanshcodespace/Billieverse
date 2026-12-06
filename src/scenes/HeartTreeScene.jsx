import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

const HEART_PALETTE = [
  '#8B0000',
  '#B00020',
  '#C21836',
  '#D98A9B',
  '#9E1B32',
  '#FF4D6D',
  '#FFF0E5',
];

function drawHeart(ctx, x, y, size, color, alpha = 1, rotation = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.scale(size / 20, size / 20);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;

  ctx.beginPath();
  ctx.moveTo(0, 6);
  ctx.bezierCurveTo(-10, -4, -14, 10, 0, 18);
  ctx.bezierCurveTo(14, 10, 10, -4, 0, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function HeartTreeScene({ config, onNext }) {
  const canvasRef = useRef(null);
  const fallingRef = useRef([]);
  const [treeReady, setTreeReady] = useState(false);

  const { lines, heading, hint, nextLabel } = config.heartTree;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 460;
    const height = 430;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Precompute tree canopy heart positions inside a lush heart-shaped crown
    const canopyHearts = [];
    const centerX = width / 2;
    const centerY = 172;
    const scale = 8.4;

    for (let i = 0; i < 320; i += 1) {
      // Parametric heart curve interior sampling
      const t = Math.random() * Math.PI * 2;
      const r = Math.pow(Math.random(), 0.48);
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );

      const x = centerX + hx * scale * r + (Math.random() - 0.5) * 8;
      const y = centerY + hy * scale * r + (Math.random() - 0.5) * 8;

      canopyHearts.push({
        x,
        y,
        targetSize: 7 + Math.random() * 11,
        color: HEART_PALETTE[i % HEART_PALETTE.length],
        rotation: (Math.random() - 0.5) * 0.65,
        delay: 0.35 + (1 - (y - 50) / 250) * 0.4 + Math.random() * 0.9,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    // Sort from bottom/center outward for organic blooming
    canopyHearts.sort((a, b) => a.delay - b.delay);

    let startTime = null;
    let rafId = 0;

    const branches = [
      { cx1: 230, cy1: 350, cx2: 222, cy2: 280, ex: 230, ey: 220, w: 14 },
      { cx1: 228, cy1: 310, cx2: 195, cy2: 260, ex: 165, ey: 205, w: 8 },
      { cx1: 232, cy1: 300, cx2: 268, cy2: 255, ex: 298, ey: 200, w: 8 },
      { cx1: 200, cy1: 245, cx2: 170, cy2: 205, ex: 135, ey: 170, w: 5 },
      { cx1: 260, cy1: 242, cx2: 295, cy2: 202, ex: 325, ey: 168, w: 5 },
      { cx1: 230, cy1: 250, cx2: 215, cy2: 195, ex: 205, ey: 150, w: 5 },
      { cx1: 230, cy1: 248, cx2: 248, cy2: 192, ex: 262, ey: 148, w: 5 },
    ];

    const render = (ts) => {
      if (!startTime) startTime = ts;
      const elapsed = (ts - startTime) / 1000;

      ctx.clearRect(0, 0, width, height);

      // Subtle glowing halo behind canopy
      const haloProgress = Math.min(elapsed / 2.2, 1);
      const grad = ctx.createRadialGradient(centerX, centerY, 15, centerX, centerY, 175);
      grad.addColorStop(0, `rgba(176, 0, 32, ${0.26 * haloProgress})`);
      grad.addColorStop(0.6, `rgba(74, 0, 31, ${0.18 * haloProgress})`);
      grad.addColorStop(1, 'rgba(16, 6, 9, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Draw growing trunk & branches
      const trunkProgress = Math.min(elapsed / 1.1, 1);
      branches.forEach((b, idx) => {
        const localP = Math.max(0, Math.min((trunkProgress - idx * 0.06) / 0.65, 1));
        if (localP <= 0) return;

        ctx.save();
        ctx.strokeStyle = '#3C121D';
        ctx.lineWidth = b.w;
        ctx.lineCap = 'round';
        ctx.shadowColor = 'rgba(139, 0, 0, 0.4)';
        ctx.shadowBlur = 8;

        ctx.beginPath();
        const steps = 22;
        const maxStep = Math.floor(steps * localP);
        for (let s = 0; s <= maxStep; s += 1) {
          const t = s / steps;
          const mt = 1 - t;
          const x =
            mt * mt * mt * 230 +
            3 * mt * mt * t * b.cx1 +
            3 * mt * t * t * b.cx2 +
            t * t * t * b.ex;
          const y =
            mt * mt * mt * 392 +
            3 * mt * mt * t * b.cy1 +
            3 * mt * t * t * b.cy2 +
            t * t * t * b.ey;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      });

      // Draw blooming canopy hearts
      canopyHearts.forEach((h) => {
        const p = Math.max(0, Math.min((elapsed - h.delay) / 0.55, 1));
        if (p <= 0) return;
        const ease = 1 - Math.pow(1 - p, 3);
        const breathe = 1 + Math.sin(elapsed * 2.1 + h.pulsePhase) * 0.06;
        drawHeart(
          ctx,
          h.x,
          h.y,
          h.targetSize * ease * breathe,
          h.color,
          0.92 * ease,
          h.rotation
        );
      });

      // Spawn gentle falling heart petals periodically
      if (elapsed > 2.2 && Math.random() < 0.06 && fallingRef.current.length < 24) {
        const origin = canopyHearts[Math.floor(Math.random() * canopyHearts.length)];
        fallingRef.current.push({
          x: origin.x,
          y: origin.y,
          vx: (Math.random() - 0.5) * 0.65,
          vy: 0.7 + Math.random() * 0.9,
          size: 7 + Math.random() * 6,
          color: origin.color,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.04,
          alpha: 0.9,
        });
      }

      // Update & draw falling/burst hearts
      fallingRef.current = fallingRef.current.filter((fh) => {
        fh.x += fh.vx + Math.sin(elapsed * 2 + fh.y * 0.03) * 0.25;
        fh.y += fh.vy;
        fh.rot += fh.vRot;
        if (fh.y > 395) fh.alpha -= 0.05;
        if (fh.alpha <= 0) return false;
        drawHeart(ctx, fh.x, fh.y, fh.size, fh.color, fh.alpha, fh.rot);
        return true;
      });

      // Ground glow under trunk
      ctx.save();
      const baseGrad = ctx.createRadialGradient(230, 396, 4, 230, 396, 110);
      baseGrad.addColorStop(0, 'rgba(194, 24, 54, 0.35)');
      baseGrad.addColorStop(1, 'rgba(16, 6, 9, 0)');
      ctx.fillStyle = baseGrad;
      ctx.beginPath();
      ctx.ellipse(230, 396, 120, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      if (elapsed > 2.0) {
        setTreeReady(true);
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleCanvasTap = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 460;
    const clickY = ((e.clientY - rect.top) / rect.height) * 430;

    for (let i = 0; i < 12; i += 1) {
      fallingRef.current.push({
        x: clickX + (Math.random() - 0.5) * 30,
        y: clickY + (Math.random() - 0.5) * 30,
        vx: (Math.random() - 0.5) * 2.4,
        vy: -1.4 + Math.random() * 2.5,
        size: 9 + Math.random() * 7,
        color: HEART_PALETTE[i % HEART_PALETTE.length],
        rot: (Math.random() - 0.5) * 1.2,
        vRot: (Math.random() - 0.5) * 0.08,
        alpha: 0.98,
      });
    }
  };

  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-burgundy-radial px-4 pt-20 pb-14">
      {/* Subtle Himalayan mountain silhouette along bottom horizon */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 right-0 w-full opacity-35"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 220 L0 165 L140 110 L270 155 L430 78 L580 140 L740 62 L910 135 L1080 84 L1240 142 L1360 102 L1440 138 L1440 220 Z"
          fill="#1B060E"
        />
      </svg>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        {/* Heart Tree Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9 }}
          className="relative flex flex-col items-center w-full max-w-[310px] sm:max-w-[440px]"
        >
          <canvas
            ref={canvasRef}
            onClick={handleCanvasTap}
            className="h-auto w-full max-w-[310px] sm:max-w-[440px] cursor-pointer drop-shadow-[0_0_28px_rgba(139,0,0,0.45)]"
            style={{ aspectRatio: '460 / 430' }}
          />
          <span className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#D98A9B]/80">
            <Sparkles className="h-3.5 w-3.5 text-[#C21836]" />
            {hint}
          </span>
        </motion.div>

        {/* Story & Birthday Message */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: treeReady ? 1 : 0.45, y: 0 }}
          transition={{ duration: 0.9 }}
          className="card-glass-burgundy flex max-w-lg flex-col items-center rounded-3xl p-6 text-center sm:p-9 lg:items-start lg:text-left"
        >
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C21836]/40 bg-[#8B0000]/30 px-3.5 py-1 text-xs uppercase tracking-[0.2em] text-[#FFF0E5]/90">
            Chapter II • The Heart Tree
          </span>

          <div className="space-y-4">
            {lines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.45, duration: 0.7 }}
                className="font-serif text-xl sm:text-2xl leading-relaxed text-[#FFF0E5]/95 italic"
              >
                “{line}”
              </motion.p>
            ))}
          </div>

          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.6, duration: 0.75 }}
            className="mt-6 font-serif text-3xl sm:text-5xl font-semibold text-[#FFF0E5] text-glow-red"
          >
            {heading}
          </motion.h2>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.0 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={onNext}
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#8B0000] via-[#B00020] to-[#C21836] px-7 py-3.5 text-sm font-medium text-[#FFF0E5] shadow-[0_0_28px_rgba(176,0,32,0.5)] transition hover:shadow-[0_0_38px_rgba(194,24,54,0.8)] cursor-pointer"
          >
            <span>{nextLabel}</span>
            <ArrowRight className="h-4 w-4" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
