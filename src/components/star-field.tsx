'use client';

import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  depth: number;
  size: number;
  phase: number;
  glow: number;
  flare: boolean;
}

const CRUISE = 1;
const WARP = 26;
const FRAME_MS = 32;
const GLOW_COLORS = ['214,232,255', '176,214,255', '255,226,240', '190,245,240'];

/** Seeded, so the sky looks the same on every visit. */
const createStars = (count: number): Star[] => {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: count }, () => ({
    x: random() * 2 - 1,
    y: random() * 2 - 1,
    depth: random(),
    size: 0.35 + random() * random() * 1.5,
    phase: random() * 6.28,
    glow: Math.floor(random() * GLOW_COLORS.length),
    flare: random() > 0.93
  }));
};

const createGlow = (color: string): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const context = canvas.getContext('2d');
  if (!context) return canvas;
  const gradient = context.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, `rgba(${color},1)`);
  gradient.addColorStop(0.09, `rgba(${color},.85)`);
  gradient.addColorStop(0.22, `rgba(${color},.2)`);
  gradient.addColorStop(1, `rgba(${color},0)`);
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  return canvas;
};

/** The footer's stars. They drift slowly, and streak past while `warp` is on. */
export const StarField = ({ warp }: { warp: boolean }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetSpeed = useRef(CRUISE);

  useEffect(() => {
    targetSpeed.current = warp ? WARP : CRUISE;
  }, [warp]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const stars = createStars(780);
    const glows = GLOW_COLORS.map(createGlow);
    let time = 0;
    let distance = 0;
    let speed = CRUISE;
    let pixelRatio = 1;
    let last = 0;
    let frame = 0;

    const draw = () => {
      const { width, height } = canvas;
      const reach = Math.hypot(width, height) / 2;
      const cos = Math.cos(time * 0.012);
      const sin = Math.sin(time * 0.012);
      const visible = Math.min(stars.length, 220 + canvas.clientWidth * 0.4);

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';

      for (let i = 0; i < visible; i++) {
        const star = stars[i];
        const depth = (star.depth + distance * 0.011) % 1;
        const zoom = 0.28 + depth * depth * 1.5;
        const x = width / 2 + (star.x * cos - star.y * sin) * zoom * reach;
        const y = height / 2 + (star.x * sin + star.y * cos) * zoom * reach;
        if (x < -40 || y < -40 || x > width + 40 || y > height + 40) continue;

        const fade = Math.min(1, depth * 2.4) * Math.min(1, (1 - depth) * 10);
        const alpha = fade * (0.86 + 0.14 * Math.sin(time * 2.2 + star.phase));
        const size = (6 + 17 * depth) * star.size * pixelRatio;
        const glow = glows[star.glow];

        if (speed > 2) {
          const trail = 1 - Math.min(0.2, speed * 0.006);
          context.globalAlpha = fade * 0.55;
          context.strokeStyle = '#cfe4ff';
          context.lineWidth = Math.max(1, size * 0.09);
          context.beginPath();
          context.moveTo(width / 2 + (x - width / 2) * trail, height / 2 + (y - height / 2) * trail);
          context.lineTo(x, y);
          context.stroke();
        }

        context.globalAlpha = alpha;
        context.drawImage(glow, x - size / 2, y - size / 2, size, size);

        if (star.flare) {
          const ray = size * 1.5;
          context.globalAlpha = alpha * 0.5;
          context.drawImage(glow, x - ray, y - ray * 0.03, ray * 2, ray * 0.06);
          context.drawImage(glow, x - ray * 0.03, y - ray, ray * 0.06, ray * 2);
        }
      }
      context.globalAlpha = 1;
    };

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS) return;
      const seconds = Math.min(now - (last || now), 60) / 1000;
      speed += (targetSpeed.current - speed) * Math.min(1, seconds * 3.2);
      time += seconds;
      distance += seconds * speed;
      last = now;
      draw();
    };

    const resizeObserver = new ResizeObserver(() => {
      if (!canvas.clientWidth || !canvas.clientHeight) return;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.clientWidth * pixelRatio;
      canvas.height = canvas.clientHeight * pixelRatio;
      draw();
    });
    resizeObserver.observe(canvas);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const visibilityObserver = new IntersectionObserver(entries => {
      cancelAnimationFrame(frame);
      if (entries.at(-1)?.isIntersecting && !reducedMotion) frame = requestAnimationFrame(tick);
    });
    visibilityObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" />;
};
