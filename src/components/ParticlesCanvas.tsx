import React, { useEffect, useRef } from 'react';

interface Ember {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  alpha: number;
  isCrimson: boolean;
  phase: number;
}

export const ParticlesCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const count = Math.min(54, Math.max(26, Math.floor(width / 28)));
    const embers: Ember[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.7,
      speedY: Math.random() * 0.52 + 0.16,
      driftX: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.62 + 0.18,
      isCrimson: i % 2 === 0,
      phase: Math.random() * Math.PI * 2,
    }));

    let time = 0;
    const render = () => {
      time += 0.014;
      ctx.clearRect(0, 0, width, height);

      for (const e of embers) {
        e.y -= e.speedY;
        e.x += e.driftX + Math.sin(time + e.phase) * 0.22;

        if (e.y < -12) {
          e.y = height + 12;
          e.x = Math.random() * width;
        }
        if (e.x < -12) e.x = width + 12;
        if (e.x > width + 12) e.x = -12;

        const flicker = 0.7 + Math.sin(time * 2.5 + e.phase) * 0.3;
        const opacity = e.alpha * flicker;

        const grad = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.radius * 4.2);
        if (e.isCrimson) {
          grad.addColorStop(0, `rgba(255, 36, 54, ${opacity})`);
          grad.addColorStop(0.5, `rgba(217, 20, 36, ${opacity * 0.4})`);
          grad.addColorStop(1, 'rgba(94, 8, 16, 0)');
        } else {
          grad.addColorStop(0, `rgba(255, 217, 112, ${opacity})`);
          grad.addColorStop(0.5, `rgba(230, 184, 76, ${opacity * 0.38})`);
          grad.addColorStop(1, 'rgba(184, 126, 28, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.radius * 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 opacity-85"
    />
  );
};
