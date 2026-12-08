import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

/**
 * Canvas petal system — marigold, rose and jasmine petals that tumble in faux-3D
 * (their width follows a spinning cosine so they flip as they fall).
 *
 * - `ambient` keeps a light, continuous drift while the canvas is on screen.
 * - `burstOnEnter` showers a generous handful the first time it scrolls into view.
 * - The imperative `shower(x?, y?)` handle lets parents throw petals on demand.
 *
 * Rendering stops entirely when the canvas is off screen, the tab is hidden, or
 * no petals remain. Reduced-motion users get nothing (the canvas stays empty).
 */

export interface PetalFieldHandle {
  shower: (count?: number, originX?: number, originY?: number) => void;
}

interface PetalFieldProps {
  ambient?: number;
  burstOnEnter?: number;
  palette?: string[];
  className?: string;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vrot: number;
  flip: number;
  vflip: number;
  sway: number;
  swaySpeed: number;
  color: string;
  life: number;
  kind: 0 | 1 | 2;
  ambient: boolean;
}

const DEFAULT_PALETTE = ['#F29A2E', '#F5B82E', '#E8742A', '#C8102E', '#9E1B32', '#FFF6E6', '#FBE7C6'];

export const PetalField = forwardRef<PetalFieldHandle, PetalFieldProps>(
  ({ ambient = 0, burstOnEnter = 0, palette = DEFAULT_PALETTE, className }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const api = useRef<PetalFieldHandle>({ shower: () => {} });

    useImperativeHandle(ref, () => ({
      shower: (count, ox, oy) => api.current.shower(count, ox, oy),
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const isSmall = window.innerWidth < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 2);
      let w = 0;
      let h = 0;
      const petals: Petal[] = [];
      let raf = 0;
      let running = false;
      let onScreen = false;
      let burstDone = false;
      let last = performance.now();
      const ambientTarget = isSmall ? Math.round(ambient * 0.55) : ambient;

      const resize = () => {
        const r = canvas.getBoundingClientRect();
        if (Math.round(r.width) === Math.round(w) && Math.round(r.height) === Math.round(h)) return;
        w = r.width;
        h = r.height;
        canvas.width = Math.max(1, Math.round(w * dpr));
        canvas.height = Math.max(1, Math.round(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };

      const spawn = (isAmbient: boolean, ox?: number, oy?: number): Petal => {
        const fromPoint = ox !== undefined && oy !== undefined;
        const size = (isSmall ? 7 : 9) + Math.random() * (isSmall ? 8 : 12);
        return {
          x: fromPoint ? ox! : Math.random() * w,
          y: fromPoint ? oy! : -20 - Math.random() * (isAmbient ? h * 0.2 : h * 0.6),
          vx: fromPoint ? (Math.random() - 0.5) * 7 : (Math.random() - 0.5) * 0.6,
          vy: fromPoint ? -3 - Math.random() * 5 : 0.6 + Math.random() * 1.1,
          size,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.05,
          flip: Math.random() * Math.PI * 2,
          vflip: 0.02 + Math.random() * 0.05,
          sway: Math.random() * Math.PI * 2,
          swaySpeed: 0.01 + Math.random() * 0.02,
          color: palette[Math.floor(Math.random() * palette.length)],
          life: 1,
          kind: (Math.floor(Math.random() * 3) as 0 | 1 | 2),
          ambient: isAmbient,
        };
      };

      const drawPetal = (p: Petal) => {
        const sx = Math.cos(p.flip);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.max(0.12, Math.abs(sx)), 1);
        ctx.globalAlpha = Math.min(1, p.life) * 0.95;
        const s = p.size;
        ctx.beginPath();
        if (p.kind === 0) {
          // teardrop marigold petal with frilled tip
          ctx.moveTo(0, -s);
          ctx.bezierCurveTo(s * 0.75, -s * 0.6, s * 0.55, s * 0.7, 0, s);
          ctx.bezierCurveTo(-s * 0.55, s * 0.7, -s * 0.75, -s * 0.6, 0, -s);
        } else if (p.kind === 1) {
          // rounded rose petal
          ctx.moveTo(0, -s * 0.8);
          ctx.bezierCurveTo(s * 0.95, -s * 0.9, s * 0.8, s * 0.6, 0, s * 0.85);
          ctx.bezierCurveTo(-s * 0.8, s * 0.6, -s * 0.95, -s * 0.9, 0, -s * 0.8);
        } else {
          // slender jasmine petal
          ctx.ellipse(0, 0, s * 0.32, s * 0.95, 0, 0, Math.PI * 2);
        }
        ctx.fillStyle = p.color;
        ctx.fill();
        // midrib highlight gives a sense of curvature as the petal flips
        ctx.globalAlpha *= 0.35 + 0.35 * sx;
        ctx.strokeStyle = 'rgba(255,255,255,0.55)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(0, -s * 0.6);
        ctx.quadraticCurveTo(s * 0.12, 0, 0, s * 0.6);
        ctx.stroke();
        ctx.restore();
      };

      const tick = (now: number) => {
        const dt = Math.min(3, (now - last) / 16.67);
        last = now;
        ctx.clearRect(0, 0, w, h);

        const ambientCount = petals.reduce((n, p) => n + (p.ambient ? 1 : 0), 0);
        if (onScreen && ambientCount < ambientTarget && Math.random() < 0.15) {
          petals.push(spawn(true));
        }

        for (let i = petals.length - 1; i >= 0; i--) {
          const p = petals[i];
          p.sway += p.swaySpeed * dt;
          p.vy = Math.min(p.vy + 0.045 * dt, p.ambient ? 1.4 : 2.6);
          p.vx *= 0.985;
          p.x += (p.vx + Math.sin(p.sway) * 0.7) * dt;
          p.y += p.vy * dt;
          p.rot += p.vrot * dt;
          p.flip += p.vflip * dt;
          if (p.y > h - 30) p.life -= 0.03 * dt;
          if (p.y > h + 30 || p.life <= 0 || p.x < -60 || p.x > w + 60) {
            petals.splice(i, 1);
            continue;
          }
          drawPetal(p);
        }

        if (petals.length === 0 && (!onScreen || ambientTarget === 0)) {
          running = false;
          ctx.clearRect(0, 0, w, h);
          return;
        }
        raf = requestAnimationFrame(tick);
      };

      const start = () => {
        if (running || document.hidden) return;
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      };
      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };

      api.current.shower = (count = 40, ox, oy) => {
        const n = isSmall ? Math.round(count * 0.6) : count;
        for (let i = 0; i < n; i++) petals.push(spawn(false, ox, oy));
        start();
      };

      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(canvas);

      const io = new IntersectionObserver(
        ([entry]) => {
          onScreen = entry.isIntersecting;
          if (onScreen) {
            if (!burstDone && burstOnEnter > 0) {
              burstDone = true;
              api.current.shower(burstOnEnter);
            }
            start();
          } else if (petals.every((p) => p.ambient)) {
            petals.length = 0;
            stop();
          }
        },
        { threshold: 0.25 }
      );
      io.observe(canvas);

      const onVis = () => (document.hidden ? stop() : onScreen && start());
      document.addEventListener('visibilitychange', onVis);

      return () => {
        stop();
        ro.disconnect();
        io.disconnect();
        document.removeEventListener('visibilitychange', onVis);
      };
    }, [ambient, burstOnEnter, palette]);

    return (
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 w-full h-full ${className ?? ''}`}
      />
    );
  }
);
PetalField.displayName = 'PetalField';
