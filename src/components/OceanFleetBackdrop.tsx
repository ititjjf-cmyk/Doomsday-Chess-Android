import React, { useEffect, useRef } from 'react';
import oceanStormSeaImg from '../assets/images/ocean_storm_sea.webp';

interface OceanFleetBackdropProps {
  /** Slightly stronger dimming scrim for menu readability */
  menuMode?: boolean;
  /** Toggle heavy rain, water ripples, storm shadows & lightning flashes */
  stormEnabled?: boolean;
}

interface BoltSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

function buildLightningBolt(startX: number, endY: number): BoltSegment[] {
  const segs: BoltSegment[] = [];
  let cx = startX;
  let cy = -8;
  const steps = 8;
  const dy = (endY - cy) / steps;
  for (let i = 0; i < steps; i++) {
    const nx = cx + (Math.random() - 0.5) * 44;
    const ny = cy + dy;
    segs.push({ x1: cx, y1: cy, x2: nx, y2: ny });
    if (i > 1 && i < steps - 2 && Math.random() < 0.35) {
      let bx = nx;
      let by = ny;
      const dir = Math.random() < 0.5 ? -1 : 1;
      for (let b = 0; b < 2; b++) {
        const bnx = bx + dir * (14 + Math.random() * 20);
        const bny = by + dy * 0.72;
        segs.push({ x1: bx, y1: by, x2: bnx, y2: bny });
        bx = bnx;
        by = bny;
      }
    }
    cx = nx;
    cy = ny;
  }
  return segs;
}

/**
 * Ultra-lightweight stormy ocean backdrop (Godzilla vs. Kong Tasman Sea palette).
 * Uses a compressed static 109KB WebP ocean surface + 24fps-throttled batched Canvas 2D
 * rolling crests, whitecap streaks, slanted rain, ripples & lightning for zero lag even
 * on mobile or during heavy ability effects.
 */
export const OceanFleetBackdrop: React.FC<OceanFleetBackdropProps> = ({
  menuMode = false,
  stormEnabled = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stormRef = useRef<boolean>(stormEnabled);

  useEffect(() => {
    stormRef.current = stormEnabled;
  }, [stormEnabled]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let width = 1;
    let height = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      // Lightweight DPR=1 canvas keeps storm silky-smooth on every device
      canvas.width = Math.round(width);
      canvas.height = Math.round(height);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const swells = Array.from({ length: 7 }, (_, i) => ({
      yFrac: (i / 7) * 1.14 - 0.07,
      amp: 4 + (i % 3) * 2.2,
      freq: 0.0046 + (i % 2) * 0.0018,
      speed: 0.0085 + (i % 4) * 0.0024,
      phase: i * 1.85,
    }));

    const foamPatches = Array.from({ length: 16 }, (_, i) => ({
      xSeed: (i * 0.317 + 0.07) % 1,
      ySeed: (i * 0.619 + 0.13) % 1,
      len: 26 + (i % 4) * 16,
      speed: 8 + (i % 3) * 3,
    }));

    const backRain = Array.from({ length: 58 }, (_, i) => ({
      x: ((i * 0.293) % 1.25) - 0.12,
      y: ((i * 0.719) % 1.25) - 0.12,
      len: 15 + (i % 3) * 6,
      speed: 1.15 + (i % 4) * 0.14,
    }));
    const frontRain = Array.from({ length: 26 }, (_, i) => ({
      x: ((i * 0.431) % 1.25) - 0.12,
      y: ((i * 0.587) % 1.25) - 0.12,
      len: 26 + (i % 3) * 9,
      speed: 1.7 + (i % 4) * 0.16,
    }));

    const ripples = Array.from({ length: 10 }, (_, i) => ({
      x: ((i * 0.371) % 0.92) + 0.04,
      y: ((i * 0.529) % 0.92) + 0.04,
      offset: (i * 0.45) % 1.2,
      period: 1.1 + (i % 3) * 0.22,
      maxR: 9 + (i % 3) * 4,
    }));

    let nextFlashAt = 3.2 + Math.random() * 4.5;
    let flashStart = -10;
    let flashDuration = 0.45;
    let flashX = 0.5;
    let currentBolt: BoltSegment[] = [];
    let lastDrawMs = 0;
    const windDx = -0.24;

    const drawFrame = (tsMs: number) => {
      // Throttle to ~24fps so storm stays crisp, calm, and ultra-light on CPU/GPU
      if (!prefersReduced && lastDrawMs > 0 && tsMs - lastDrawMs < 41) {
        rafId = requestAnimationFrame(drawFrame);
        return;
      }
      const dt = lastDrawMs > 0 ? Math.min(0.08, (tsMs - lastDrawMs) * 0.001) : 0.041;
      lastDrawMs = tsMs;
      const t = tsMs * 0.001;
      const storm = stormRef.current;

      ctx.clearRect(0, 0, width, height);

      // 1) Batched slow rolling silver swell crests
      ctx.beginPath();
      const step = Math.max(56, width / 14);
      for (let i = 0; i < swells.length; i++) {
        const s = swells[i];
        const driftY = ((s.yFrac + t * s.speed) % 1.14) - 0.07;
        const baseY = driftY * height;
        const phaseX = t * (14 + (i % 3) * 4) + s.phase;
        for (let x = -step; x <= width + step; x += step) {
          const wy = baseY + Math.sin((x + phaseX) * s.freq + s.phase) * s.amp;
          if (x === -step) ctx.moveTo(x, wy);
          else ctx.lineTo(x, wy);
        }
      }
      ctx.strokeStyle = 'rgba(186, 210, 212, 0.14)';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // 2) Batched whitecap foam streaks
      ctx.beginPath();
      ctx.lineCap = 'round';
      for (let i = 0; i < foamPatches.length; i++) {
        const f = foamPatches[i];
        const fx = ((f.xSeed * width + t * f.speed * 0.45) % (width + 120)) - 60;
        const fy = ((f.ySeed * height + t * f.speed) % (height + 80)) - 40;
        ctx.moveTo(fx, fy);
        ctx.quadraticCurveTo(fx + f.len * 0.5, fy - 2.5, fx + f.len, fy + 2.5);
      }
      ctx.strokeStyle = 'rgba(218, 234, 236, 0.16)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      if (storm) {
        if (!prefersReduced && t >= nextFlashAt) {
          flashStart = t;
          flashDuration = 0.42 + Math.random() * 0.22;
          flashX = 0.16 + Math.random() * 0.68;
          currentBolt = buildLightningBolt(
            flashX * width,
            height * (0.28 + Math.random() * 0.26)
          );
          nextFlashAt = t + 6.5 + Math.random() * 6.5;
        }

        let flashPower = 0;
        const age = t - flashStart;
        if (age >= 0 && age <= flashDuration) {
          const p = age / flashDuration;
          if (p < 0.18) flashPower = p / 0.18;
          else if (p < 0.3) flashPower = 0.28;
          else if (p < 0.46) flashPower = 0.85 - (p - 0.3) * 1.4;
          else flashPower = Math.max(0, 0.58 * (1 - (p - 0.46) / 0.54));
        }

        if (flashPower > 0.03) {
          ctx.fillStyle = `rgba(196, 228, 246, ${0.18 * flashPower})`;
          ctx.fillRect(0, 0, width, height);

          if (currentBolt.length > 0 && flashPower > 0.24) {
            ctx.beginPath();
            for (const seg of currentBolt) {
              ctx.moveTo(seg.x1, seg.y1);
              ctx.lineTo(seg.x2, seg.y2);
            }
            ctx.strokeStyle = `rgba(156, 214, 245, ${0.42 * flashPower})`;
            ctx.lineWidth = 6.5;
            ctx.stroke();
            ctx.strokeStyle = `rgba(242, 250, 255, ${0.9 * flashPower})`;
            ctx.lineWidth = 2;
            ctx.stroke();
          }
        }

        // Batched splash ripples
        ctx.beginPath();
        for (let i = 0; i < ripples.length; i++) {
          const rp = ripples[i];
          const phase = ((t + rp.offset) % rp.period) / rp.period;
          const r = phase * rp.maxR;
          const cx = rp.x * width;
          const cy = rp.y * height;
          ctx.moveTo(cx + r * 1.3, cy);
          ctx.ellipse(cx, cy, r * 1.3, r * 0.78, 0, 0, Math.PI * 2);
        }
        ctx.strokeStyle = 'rgba(206, 226, 230, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Batched background fine rain
        ctx.beginPath();
        for (let i = 0; i < backRain.length; i++) {
          const r = backRain[i];
          if (!prefersReduced) {
            r.y += dt * r.speed;
            r.x += dt * r.speed * windDx;
            if (r.y > 1.1 || r.x < -0.14) {
              r.y = -0.06 - (i % 5) * 0.03;
              r.x = (r.x + 1.34 + ((i * 0.07) % 0.19)) % 1.25;
            }
          }
          const rx = r.x * width;
          const ry = r.y * height;
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx + r.len * windDx, ry + r.len);
        }
        ctx.strokeStyle = `rgba(202, 222, 228, ${0.22 + flashPower * 0.18})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Batched foreground heavy rain
        ctx.beginPath();
        for (let i = 0; i < frontRain.length; i++) {
          const r = frontRain[i];
          if (!prefersReduced) {
            r.y += dt * r.speed;
            r.x += dt * r.speed * windDx;
            if (r.y > 1.12 || r.x < -0.14) {
              r.y = -0.08 - (i % 4) * 0.03;
              r.x = (r.x + 1.36 + ((i * 0.11) % 0.21)) % 1.25;
            }
          }
          const rx = r.x * width;
          const ry = r.y * height;
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx + r.len * windDx, ry + r.len);
        }
        ctx.strokeStyle = `rgba(224, 240, 246, ${0.32 + flashPower * 0.22})`;
        ctx.lineWidth = 1.45;
        ctx.stroke();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReduced) {
      drawFrame(0);
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [menuMode]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#0a1416]"
      aria-hidden="true"
    >
      {/* Static compressed 109KB stormy Tasman Sea photo (zero giant transform repaints) */}
      <div
        className="absolute inset-0 bg-cover"
        style={{
          backgroundImage: `url(${oceanStormSeaImg})`,
          backgroundPosition: '50% 82%',
        }}
      />
      {/* Static atmospheric slate-teal wash + edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: stormEnabled
            ? menuMode
              ? 'radial-gradient(ellipse at 50% 50%, rgba(8,18,20,0.34) 0%, rgba(3,9,11,0.82) 100%)'
              : 'radial-gradient(ellipse at 50% 50%, rgba(10,22,25,0.22) 0%, rgba(3,9,11,0.68) 100%)'
            : menuMode
            ? 'radial-gradient(ellipse at 50% 50%, rgba(10,22,25,0.24) 0%, rgba(4,11,13,0.72) 100%)'
            : 'radial-gradient(ellipse at 50% 50%, rgba(12,26,29,0.14) 0%, rgba(5,12,14,0.52) 100%)',
        }}
      />
      {/* 24fps batched Canvas 2D wave crests, foam, rain, splashes & lightning */}
      <canvas ref={canvasRef} className="relative z-10 w-full h-full block" />
    </div>
  );
};
