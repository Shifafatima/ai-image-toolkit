import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  r: number;
  vy: number;
  drift: number;
  phase: number;
  alpha: number;
  tint: number;
}

/**
 * Light snowfall on one canvas, drawn behind the page content (z-index -1
 * inside .app-bg), so it never covers a tool or catches a click. It is off for
 * visitors who ask for reduced motion and pauses while the tab is hidden.
 */
export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let raf = 0;
    let last = performance.now();

    const make = (y?: number): Flake => ({
      x: Math.random() * w,
      y: y ?? Math.random() * h,
      r: 1 + Math.random() * 2.4,
      vy: 18 + Math.random() * 32,
      drift: 8 + Math.random() * 18,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.35 + Math.random() * 0.5,
      tint: Math.floor(Math.random() * 4),
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, Math.max(24, (w * h) / 26000)));
      flakes = Array.from({ length: count }, () => make());
    };

    // Dark mode: white snow. Light mode: white snow would vanish, so the
    // flakes take festive colours (red, green, gold, ice blue) instead.
    const LIGHT = ['220,38,38', '22,163,74', '234,179,8', '96,165,250'];
    const isDark = () => document.documentElement.classList.contains('dark');

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      const dark = isDark();
      for (const f of flakes) {
        f.phase += dt;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * f.drift * dt;
        if (f.y - f.r > h) Object.assign(f, make(-f.r * 2));
        if (f.x < -5) f.x = w + 5;
        else if (f.x > w + 5) f.x = -5;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(255,255,255,${f.alpha})`
          : `rgba(${LIGHT[f.tint]},${Math.min(0.85, f.alpha + 0.15)})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="xmas-snow" />;
}
