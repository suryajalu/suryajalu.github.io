import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  phase: number;
}

export function AmbientParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let time = 0;
    let particles: Particle[] = [];

    const createParticles = (w: number, h: number): Particle[] => {
      const count = Math.min(80, Math.max(28, Math.floor((w * h) / 22000)));
      return Array.from({ length: count }, (_, i) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.04 - Math.random() * 0.1,
        radius: 1.1 + Math.random() * 1.6,
        alpha: 0.35 + Math.random() * 0.65,
        phase: i * 0.9,
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawFrame = (stepMotion: boolean) => {
      const isDark = document.documentElement.classList.contains('dark');
      ctx.clearRect(0, 0, width, height);

      if (stepMotion) {
        time += 0.012;
      }

      for (const p of particles) {
        if (stepMotion) {
          p.x += p.vx + Math.sin(time + p.phase) * 0.04;
          p.y += p.vy;

          if (p.y < -8) {
            p.y = height + 8;
            p.x = Math.random() * width;
          }
          if (p.x < -8) p.x = width + 8;
          if (p.x > width + 8) p.x = -8;
        }

        const twinkle = stepMotion ? 0.78 + 0.22 * Math.sin(time * 1.6 + p.phase) : 1;
        const baseOpacity = isDark ? 0.22 : 0.28;
        const opacity = baseOpacity * p.alpha * twinkle;
        const sizeScale = isDark ? 1 : 1.15;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * sizeScale, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(226, 232, 240, ${opacity.toFixed(3)})`
          : `rgba(51, 65, 85, ${opacity.toFixed(3)})`;
        ctx.fill();
      }
    };

    const loop = () => {
      raf = 0;
      if (!visible) return;
      drawFrame(!reducedMotion);
      if (!reducedMotion) {
        raf = requestAnimationFrame(loop);
      }
    };

    const start = () => {
      if (raf || !visible) return;
      drawFrame(false);
      if (!reducedMotion) {
        raf = requestAnimationFrame(loop);
      }
    };

    const onVisibilityChange = () => {
      visible = !document.hidden;
      if (visible) {
        start();
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const themeObserver = new MutationObserver(() => {
      drawFrame(false);
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibilityChange);

    resize();
    start();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}