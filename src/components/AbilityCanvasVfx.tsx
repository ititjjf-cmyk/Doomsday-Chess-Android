import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { MapTheme, SquareCoord } from '../game/chessTypes';
import { AbilityCinematicEvent } from '../game/abilityVfx';
import { CosmicCinematicEvent } from '../game/cosmicEntities';
import { ARK_META } from '../game/arkRoster';
import {
  drawChompingJaws,
  drawDestructoDisc,
  drawDnaHelixBeam,
  drawElementalBreathCone,
  drawElementMeteors,
  drawFletchedArrow,
  drawHydraHeads,
  drawInterlockingChain,
  drawLightsaberSwing,
  drawReaperScythe,
  drawShieldThrow,
  drawSonicRings,
  drawThrownCards,
  drawTwinEyeLasers,
} from './canvasVfxDrawers';

interface AbilityCanvasVfxProps {
  abilityEvent: AbilityCinematicEvent | null;
  cosmicEvent: CosmicCinematicEvent | null;
  flipped: boolean;
  mapTheme: MapTheme;
  boardRef?: React.RefObject<HTMLDivElement | null>;
  rotated90?: boolean;
}

type ParticleKind =
  | 'spark'
  | 'glow'
  | 'dust'
  | 'ash'
  | 'shard'
  | 'ring'
  | 'ember'
  | 'feather'
  | 'crow'
  | 'water'
  | 'card'
  | 'rubble'
  | 'rune'
  | 'star';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  secondary?: string;
  drag: number;
  gravity: number;
  kind: ParticleKind;
  angle: number;
  spin: number;
  delay: number;
}

interface Pt {
  x: number;
  y: number;
}

function squareToNorm(coord: SquareCoord, flipped: boolean): Pt {
  const vr = flipped ? 7 - coord.row : coord.row;
  const vc = flipped ? 7 - coord.col : coord.col;
  return { x: vc * 0.125 + 0.0625, y: vr * 0.125 + 0.0625 };
}

function hexToRgba(hex: string, alpha: number): string {
  const cleaned = hex.replace('#', '');
  if (cleaned.length !== 6 && cleaned.length !== 3) {
    return `rgba(255,255,255,${alpha})`;
  }
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned;
  const num = parseInt(full, 16);
  return `rgba(${(num >> 16) & 255},${(num >> 8) & 255},${num & 255},${alpha})`;
}

function seededRand(seed: number): () => number {
  let s = Math.floor(Math.abs(seed)) % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Pre-rendered radial soft glow sprite for ultra-fast additive blending */
function createGlowSprite(): HTMLCanvasElement {
  const size = 96;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const g = c.getContext('2d');
  if (g) {
    const half = size / 2;
    const grad = g.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.22, 'rgba(255,255,255,0.74)');
    grad.addColorStop(0.55, 'rgba(255,255,255,0.18)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
  }
  return c;
}

/** Only true physical ground-shattering characters ever kick up dust/smoke! */
const PHYSICAL_DUST_IDS = new Set([
  'hulk',
  'the-thing',
  'anime-saitama',
  'chaos-godzilla',
  'chaos-kong',
  'us-agent',
  'chaos-kratos-gow3',
  'chaos-kratos-ragnarok',
  'chaos-omni-man',
  'chaos-odin-gow',
]);

/** Characters that fight with crisp lightsaber / energy blade cuts */
const SLASH_CHOREO_IDS = new Set([
  'wolverine',
  'black-panther',
  'hela',
  'deadpool',
  'beast',
  'anime-zoro',
  'anime-sukuna',
  'anime-madara',
  'anime-ichigo',
  'anime-yuta',
  'anime-krillin',
  'anime-sanji',
  'chaos-destoroyah',
  'chaos-red-space',
  'chaos-kong',
]);

const LIGHTSABER_IDS = new Set([
  'chaos-darth-vader',
  'chaos-darth-maul',
  'chaos-mace-windu',
  'chaos-yoda',
  'chaos-anakin',
  'chaos-obi-wan',
  'chaos-luke-skywalker',
  'chaos-ahsoka',
  'chaos-kylo-ren',
]);

const DINO_JAW_IDS = new Set([
  'chaos-rexy',
  'chaos-spinosaurus',
  'chaos-indominus-rex',
  'chaos-indoraptor',
  'chaos-giganotosaurus',
  'chaos-d-rex',
]);

const FIRE_BREATH_IDS = new Set([
  'human-torch',
  'anime-genos',
]);

const CHAIN_BLADE_IDS = new Set([
  'chaos-kratos-gow3',
  'chaos-kratos-ragnarok',
  'chaos-spawn',
  'anime-kurapika',
]);

const LIGHTNING_IDS = new Set([
  'thor',
  'storm',
  'odin',
  'black-widow',
  'yelena',
  'witch-amethyst',
  'anime-killua',
  'anime-yuji',
  'chaos-darth-sidious',
  'chaos-king-ghidorah',
  'chaos-thor-gow',
  'chaos-odin-gow',
]);

const MANDALA_IDS = new Set([
  'dr-strange',
  'wong',
  'the-ancient-one',
  'clea',
  'sylvie',
  'witch-emerald',
  'witch-heliodor',
  'professor-x',
  'cassandra-nova',
  'magneto',
  'anime-frieren',
  'anime-mahoraga',
  'anime-pain',
  'anime-sasuke',
  'anime-kakashi',
  'anime-aizen',
  'anime-yhwach',
  'anime-naruto',
  'anime-dio',
]);

const FIRE_IDS = new Set([
  'human-torch',
  'jean-grey',
  'chaos-bomb-space',
  'chaos-mothra',
  'anime-genos',
  'anime-sanji',
]);

const SHIELD_IDS = new Set([
  'captain-america',
  'red-guardian',
  'sue-storm',
  'bucky-barnes',
  'anime-android-17',
]);

const WEB_TENDRIL_IDS = new Set([
  'spider-man',
  'venom',
  'knull',
  'alioth',
  'reed-richards',
  'shang-chi',
  'anime-jinwoo',
  'anime-kurapika',
  'anime-hashirama',
  'chaos-spawn',
  'chaos-hydra',
]);

const SPEEDSTER_IDS = new Set([
  'quicksilver',
  'captain-marvel',
  'sam-wilson',
  'ghost',
  'nightcrawler',
  'ant-man',
  'mystique',
  'chaos-sonic',
  'chaos-shadow',
  'chaos-neo-metal-sonic',
  'anime-luffy',
  'anime-jotaro',
]);

const ARROW_IDS = new Set(['clint-barton', 'kate-bishop']);

const BEAM_PROFILE: Record<
  string,
  { outer: string; mid: string; core: string; width: number; helix: boolean; flat?: boolean }
> = {
  cyclops: { outer: '#991b1b', mid: '#ef4444', core: '#fee2e2', width: 0.068, helix: false, flat: true },
  ironman: { outer: '#0284c7', mid: '#38bdf8', core: '#ffffff', width: 0.056, helix: true },
  ultron: { outer: '#7f1d1d', mid: '#ef4444', core: '#fef2f2', width: 0.054, helix: false },
  sentinel: { outer: '#9f1239', mid: '#f43f5e', core: '#fff1f2', width: 0.052, helix: false },
  'dr-doom': { outer: '#047857', mid: '#22c55e', core: '#ecfdf5', width: 0.062, helix: true },
  thanos: { outer: '#6b21a8', mid: '#facc15', core: '#ffffff', width: 0.088, helix: true },
  'infinity-ultron': { outer: '#c2410c', mid: '#facc15', core: '#e0f2fe', width: 0.095, helix: true },
  'god-emperor-doom': { outer: '#059669', mid: '#a7f3d0', core: '#ffffff', width: 0.098, helix: true },
  'monica-rambeau': { outer: '#e11d48', mid: '#facc15', core: '#38bdf8', width: 0.062, helix: true },
  vision: { outer: '#ca8a04', mid: '#facc15', core: '#fef9c3', width: 0.044, helix: false, flat: true },
  'anime-goku': { outer: '#0369a1', mid: '#38bdf8', core: '#f0f9ff', width: 0.095, helix: true },
  'anime-vegeta': { outer: '#7e22ce', mid: '#facc15', core: '#fefce8', width: 0.1, helix: true },
  'anime-gohan': { outer: '#be185d', mid: '#f43f5e', core: '#fdf2f8', width: 0.044, helix: true },
  'anime-piccolo': { outer: '#7e22ce', mid: '#facc15', core: '#fdf4ff', width: 0.042, helix: true },
  'anime-android-18': { outer: '#0284c7', mid: '#7dd3fc', core: '#ffffff', width: 0.052, helix: true },
  'anime-gon': { outer: '#b45309', mid: '#f59e0b', core: '#fef9c3', width: 0.072, helix: true },
  'anime-frieza': { outer: '#6b21a8', mid: '#ec4899', core: '#ffffff', width: 0.026, helix: false },
  'chaos-godzilla': { outer: '#0369a1', mid: '#38bdf8', core: '#e0f2fe', width: 0.115, helix: true },
  'chaos-mechagodzilla': { outer: '#991b1b', mid: '#ef4444', core: '#fef2f2', width: 0.105, helix: true },
  'chaos-chuck-space': { outer: '#6d28d9', mid: '#c084fc', core: '#ffffff', width: 0.065, helix: true },
  'chaos-spacegodzilla': { outer: '#581c87', mid: '#d946ef', core: '#fae8ff', width: 0.088, helix: true },
};

function traceFractalBolt(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  jitter: number,
  depth: number,
  rand: () => number,
  pts: Pt[]
): void {
  if (depth === 0) {
    pts.push({ x: bx, y: by });
    return;
  }
  const mx = (ax + bx) * 0.5;
  const my = (ay + by) * 0.5;
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const off = (rand() - 0.5) * 2 * jitter;
  traceFractalBolt(ax, ay, mx + nx * off, my + ny * off, jitter * 0.52, depth - 1, rand, pts);
  traceFractalBolt(mx + nx * off, my + ny * off, bx, by, jitter * 0.52, depth - 1, rand, pts);
}

function drawLightningBolt(
  ctx: CanvasRenderingContext2D,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  color: string,
  coreColor: string,
  jitter: number,
  seed: number,
  alpha: number,
  widthScale = 1,
  forks = 3
): void {
  if (alpha <= 0.01) return;
  const rand = seededRand(Math.floor(seed));
  const pts: Pt[] = [{ x: ax, y: ay }];
  traceFractalBolt(ax, ay, bx, by, jitter, 4, rand, pts);

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const strokePts = (p: Pt[]) => {
    ctx.beginPath();
    ctx.moveTo(p[0].x, p[0].y);
    for (let i = 1; i < p.length; i++) ctx.lineTo(p[i].x, p[i].y);
    ctx.stroke();
  };

  ctx.globalAlpha = alpha * 0.34;
  ctx.strokeStyle = color;
  ctx.lineWidth = 13 * widthScale;
  strokePts(pts);

  ctx.globalAlpha = alpha * 0.85;
  ctx.strokeStyle = color;
  ctx.lineWidth = 4.6 * widthScale;
  strokePts(pts);

  ctx.globalAlpha = alpha;
  ctx.strokeStyle = coreColor;
  ctx.lineWidth = 1.9 * widthScale;
  strokePts(pts);

  for (let f = 0; f < forks; f++) {
    const idx = Math.floor(2 + rand() * Math.max(1, pts.length - 5));
    const origin = pts[idx];
    if (!origin) continue;
    const baseAngle =
      Math.atan2(by - ay, bx - ax) + (rand() > 0.5 ? 1 : -1) * (0.45 + rand() * 0.55);
    const branchLen = Math.hypot(bx - ax, by - ay) * (0.18 + rand() * 0.24);
    const ex = origin.x + Math.cos(baseAngle) * branchLen;
    const ey = origin.y + Math.sin(baseAngle) * branchLen;
    const bPts: Pt[] = [origin];
    traceFractalBolt(origin.x, origin.y, ex, ey, jitter * 0.48, 3, rand, bPts);
    ctx.globalAlpha = alpha * 0.5;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.8 * widthScale;
    strokePts(bPts);
    ctx.globalAlpha = alpha * 0.9;
    ctx.strokeStyle = coreColor;
    ctx.lineWidth = 1.15 * widthScale;
    strokePts(bPts);
  }
  ctx.restore();
}

function drawAnimeSpeedLines(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cy: number,
  color: string,
  alpha: number,
  seed: number,
  count = 40
): void {
  if (alpha <= 0.01) return;
  const maxR = Math.hypot(w, h) * 0.78;
  const rand = seededRand(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (rand() - 0.5) * 0.09;
    const inner = maxR * (0.16 + rand() * 0.24);
    const outer = maxR * (0.85 + rand() * 0.35);
    const spread = 0.007 + rand() * 0.015;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
    ctx.lineTo(cx + Math.cos(angle - spread) * outer, cy + Math.sin(angle - spread) * outer);
    ctx.lineTo(cx + Math.cos(angle + spread) * outer, cy + Math.sin(angle + spread) * outer);
    ctx.closePath();
    ctx.fillStyle = i % 3 === 0 ? hexToRgba('#ffffff', alpha * 0.85) : hexToRgba(color, alpha * 0.52);
    ctx.fill();
  }
  ctx.restore();
}

function drawVolumetricBeam(
  ctx: CanvasRenderingContext2D,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  outer: string,
  mid: string,
  core: string,
  progress: number,
  intensity: number,
  time: number,
  widthPx: number,
  helix = true,
  flat = false
): void {
  if (intensity <= 0.01) return;
  const ex = ax + (bx - ax) * Math.min(1, progress);
  const ey = ay + (by - ay) * Math.min(1, progress);
  const dx = ex - ax;
  const dy = ey - ay;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const flicker = 0.88 + Math.sin(time * 54) * 0.12;

  ctx.save();
  ctx.lineCap = flat ? 'butt' : 'round';

  // Outer energy glow wash
  ctx.globalAlpha = intensity * 0.28;
  ctx.strokeStyle = outer;
  ctx.lineWidth = widthPx * 1.45 * flicker;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(ex, ey);
  ctx.stroke();

  // Mid plasma cone
  ctx.globalAlpha = intensity * 0.78;
  ctx.strokeStyle = mid;
  ctx.lineWidth = widthPx * 0.74 * flicker;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(ex, ey);
  ctx.stroke();

  // Razor-bright inner core
  ctx.globalAlpha = intensity;
  ctx.strokeStyle = core;
  ctx.lineWidth = widthPx * 0.28 * flicker;
  ctx.beginPath();
  ctx.moveTo(ax, ay);
  ctx.lineTo(ex, ey);
  ctx.stroke();

  if (helix) {
    const steps = 28;
    for (let h = 0; h < 2; h++) {
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        const f = i / steps;
        const env = Math.sin(f * Math.PI);
        const wave = Math.sin(f * 15 - time * 26 + h * Math.PI) * widthPx * 0.68 * (0.3 + env * 0.7);
        const px = ax + dx * f + nx * wave;
        const py = ay + dy * f + ny * wave;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.globalAlpha = intensity * 0.78;
      ctx.strokeStyle = h === 0 ? mid : '#ffffff';
      ctx.lineWidth = h === 0 ? 3.2 : 1.6;
      ctx.stroke();
    }

    const angle = Math.atan2(dy, dx);
    for (let r = 0; r < 3; r++) {
      const f = ((time * 2.8 + r * 0.33) % 1) * Math.min(1, progress);
      ctx.save();
      ctx.translate(ax + dx * f, ay + dy * f);
      ctx.rotate(angle);
      ctx.globalAlpha = intensity * (1 - f * 0.52) * 0.85;
      ctx.strokeStyle = r % 2 === 0 ? '#ffffff' : mid;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, widthPx * 0.16, widthPx * (0.52 + f * 0.56), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  } else if (flat) {
    // Signature twin optic-blast side scanlines (Cyclops)
    for (const s of [-1, 1]) {
      ctx.globalAlpha = intensity * 0.85;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(ax + nx * s * widthPx * 0.34, ay + ny * s * widthPx * 0.34);
      ctx.lineTo(ex + nx * s * widthPx * 0.34, ey + ny * s * widthPx * 0.34);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Crisp rotating geometric mandala / rune circle drawn directly in additive Canvas */
function drawMandala(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  primary: string,
  secondary: string,
  time: number,
  alpha: number,
  variant: 'eldritch' | 'star' | 'rinnegan'
): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.globalAlpha = alpha;

  // Outer halo circle
  ctx.strokeStyle = primary;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = secondary;
  ctx.lineWidth = 1.4;
  ctx.setLineDash([7, 5]);
  ctx.save();
  ctx.rotate(time * 1.4);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.88, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
  ctx.setLineDash([]);

  if (variant === 'eldritch') {
    for (let s = 0; s < 2; s++) {
      ctx.save();
      ctx.rotate((s === 0 ? 1 : -1) * time * 1.15 + s * (Math.PI / 4));
      const r = radius * 0.68;
      ctx.strokeStyle = s === 0 ? primary : '#fef08a';
      ctx.lineWidth = s === 0 ? 2.6 : 1.8;
      ctx.strokeRect(-r, -r, r * 2, r * 2);
      ctx.restore();
    }
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.34, 0, Math.PI * 2);
    ctx.stroke();
  } else if (variant === 'star') {
    for (let t = 0; t < 2; t++) {
      ctx.save();
      ctx.rotate((t === 0 ? 1 : -1) * time * 1.2 + t * Math.PI);
      ctx.strokeStyle = t === 0 ? '#e0f2fe' : primary;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI * 2) / 3 - Math.PI / 2;
        const px = Math.cos(a) * radius * 0.82;
        const py = Math.sin(a) * radius * 0.82;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    }
  } else {
    // Rinnegan concentric gravity ripples
    for (let i = 1; i <= 4; i++) {
      ctx.strokeStyle = i % 2 === 0 ? secondary : primary;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, 0, radius * (i * 0.21), 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Razor-clean curved slash arc with glowing plasma edge */
function drawSlashArc(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  angle: number,
  sweep: number,
  outer: string,
  core: string,
  progress: number,
  alpha: number,
  thickness = 1
): void {
  if (alpha <= 0.01 || progress <= 0.01) return;
  const head = angle - sweep * 0.5 + sweep * Math.min(1, progress * 1.3);
  const tail = angle - sweep * 0.5 + sweep * Math.max(0, (progress - 0.32) * 1.38);
  if (head <= tail + 0.02) return;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.globalAlpha = alpha * 0.36;
  ctx.strokeStyle = outer;
  ctx.lineWidth = radius * 0.32 * thickness;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, tail, head);
  ctx.stroke();

  ctx.globalAlpha = alpha * 0.9;
  ctx.strokeStyle = outer;
  ctx.lineWidth = radius * 0.13 * thickness;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, tail, head);
  ctx.stroke();

  ctx.globalAlpha = alpha;
  ctx.strokeStyle = core;
  ctx.lineWidth = radius * 0.045 * thickness;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, tail, head);
  ctx.stroke();
  ctx.restore();
}

/** Dynamic sweeping geometric fracture web for ground slams & reality rips */
function drawCrackWeb(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  color: string,
  core: string,
  alpha: number,
  seed: number,
  branches = 8
): void {
  if (alpha <= 0.01) return;
  const rand = seededRand(seed);
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let i = 0; i < branches; i++) {
    let a = (i / branches) * Math.PI * 2 + (rand() - 0.5) * 0.35;
    let x = cx;
    let y = cy;
    const pts: Pt[] = [{ x, y }];
    for (let s = 0; s < 4; s++) {
      const step = radius * (0.22 + rand() * 0.18);
      a += (rand() - 0.5) * 0.65;
      x += Math.cos(a) * step;
      y += Math.sin(a) * step;
      pts.push({ x, y });
    }
    ctx.globalAlpha = alpha * 0.72;
    ctx.strokeStyle = color;
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
    ctx.stroke();

    ctx.globalAlpha = alpha;
    ctx.strokeStyle = core;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }
  ctx.restore();
}

/** Writhing organic symbiote / void / web tendrils reaching from actor to target */
function drawTendrils(
  ctx: CanvasRenderingContext2D,
  ax: number,
  ay: number,
  bx: number,
  by: number,
  color: string,
  accent: string,
  time: number,
  alpha: number,
  count = 4,
  isWeb = false
): void {
  if (alpha <= 0.01) return;
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  ctx.save();
  ctx.lineCap = 'round';

  for (let i = 0; i < count; i++) {
    const spread = (i - (count - 1) / 2) * (isWeb ? 10 : 18);
    ctx.beginPath();
    ctx.moveTo(ax, ay);
    if (isWeb) {
      // Crisp straight tensioned silk web lines
      ctx.lineTo(bx + nx * spread * 0.35, by + ny * spread * 0.35);
    } else {
      const c1x = ax + dx * 0.35 + nx * (spread + Math.sin(time * 14 + i) * 14);
      const c1y = ay + dy * 0.35 + ny * (spread + Math.cos(time * 14 + i) * 14);
      const c2x = ax + dx * 0.72 - nx * (spread * 0.8 + Math.sin(time * 16 + i * 2) * 12);
      const c2y = ay + dy * 0.72 - ny * (spread * 0.8 + Math.cos(time * 16 + i * 2) * 12);
      ctx.bezierCurveTo(c1x, c1y, c2x, c2y, bx, by);
    }
    ctx.globalAlpha = alpha * (isWeb ? 0.92 : 0.85);
    ctx.strokeStyle = color;
    ctx.lineWidth = isWeb ? 2.4 : 6.2;
    ctx.stroke();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = accent;
    ctx.lineWidth = isWeb ? 1.0 : 2.1;
    ctx.stroke();
  }
  ctx.restore();
}

/** Smooth anamorphic impact flare cross */
function drawLensFlare(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  size: number,
  alpha: number,
  sprite: HTMLCanvasElement
): void {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.drawImage(sprite, x - size * 0.5, y - size * 0.5, size, size);

  const hw = size * 1.4;
  const hh = size * 0.055;
  const hGrad = ctx.createLinearGradient(x - hw, y, x + hw, y);
  hGrad.addColorStop(0, hexToRgba(color, 0));
  hGrad.addColorStop(0.38, hexToRgba(color, alpha * 0.72));
  hGrad.addColorStop(0.5, hexToRgba('#ffffff', alpha));
  hGrad.addColorStop(0.62, hexToRgba(color, alpha * 0.72));
  hGrad.addColorStop(1, hexToRgba(color, 0));
  ctx.fillStyle = hGrad;
  ctx.fillRect(x - hw, y - hh * 0.5, hw * 2, hh);

  const vw = size * 0.04;
  const vh = size * 0.78;
  const vGrad = ctx.createLinearGradient(x, y - vh, x, y + vh);
  vGrad.addColorStop(0, hexToRgba(color, 0));
  vGrad.addColorStop(0.5, hexToRgba('#ffffff', alpha * 0.92));
  vGrad.addColorStop(1, hexToRgba(color, 0));
  ctx.fillStyle = vGrad;
  ctx.fillRect(x - vw * 0.5, y - vh, vw, vh * 2);
  ctx.restore();
}

/** Spawn clean, character-accurate particles (NO generic dust unless explicitly physical!) */
function spawnBurst(
  particles: Particle[],
  x: number,
  y: number,
  primary: string,
  secondary: string,
  scale: number,
  count: number,
  delay: number,
  opts: {
    gravity?: number;
    dust?: boolean;
    rubble?: boolean;
    feathers?: boolean;
    crows?: boolean;
    water?: boolean;
    stars?: boolean;
    cards?: boolean;
    runes?: boolean;
    rings?: number;
  } = {}
): void {
  const gravity = opts.gravity ?? 90;

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = scale * (0.35 + Math.random() * 1.35);
    const kind: ParticleKind =
      opts.cards && i % 4 === 0
        ? 'card'
        : opts.crows && i % 4 === 0
        ? 'crow'
        : opts.feathers && i % 3 === 0
        ? 'feather'
        : opts.water && i % 2 === 0
        ? 'water'
        : opts.stars && i % 3 === 0
        ? 'star'
        : opts.runes && i % 4 === 0
        ? 'rune'
        : i % 6 === 0
        ? 'shard'
        : i % 3 === 0
        ? 'ember'
        : 'spark';

    particles.push({
      x: x + (Math.random() - 0.5) * scale * 0.12,
      y: y + (Math.random() - 0.5) * scale * 0.12,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (kind === 'feather' || kind === 'ember' ? scale * 0.25 : 0),
      life: 0,
      maxLife: kind === 'crow' || kind === 'feather' ? 0.72 + Math.random() * 0.65 : 0.4 + Math.random() * 0.58,
      size:
        kind === 'crow'
          ? 7 + Math.random() * 6
          : kind === 'card'
          ? 6 + Math.random() * 5
          : kind === 'feather'
          ? 5 + Math.random() * 5
          : kind === 'shard' || kind === 'star' || kind === 'rune'
          ? 4 + Math.random() * 5
          : 2.2 + Math.random() * 3.4,
      color: i % 3 === 0 ? '#ffffff' : i % 2 === 0 ? primary : secondary,
      drag: kind === 'feather' ? 0.96 : kind === 'crow' ? 0.95 : 0.9,
      gravity:
        kind === 'feather' || kind === 'ember' || kind === 'rune'
          ? -38
          : kind === 'crow'
          ? -22
          : kind === 'water'
          ? 240
          : gravity,
      kind,
      angle,
      spin: (Math.random() - 0.5) * (kind === 'card' || kind === 'shard' ? 14 : 5),
      delay,
    });
  }

  const rings = opts.rings ?? 2;
  for (let r = 0; r < rings; r++) {
    particles.push({
      x,
      y,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 0.42 + r * 0.2,
      size: scale * (0.14 + r * 0.08),
      color: r === 0 ? '#ffffff' : primary,
      drag: 1,
      gravity: 0,
      kind: 'ring',
      angle: 0,
      spin: 0,
      delay: delay + r * 0.065,
    });
  }

  // ONLY physical earth-slam characters get dust puffs and flying stone rubble!
  if (opts.dust) {
    for (let d = 0; d < 14; d++) {
      const a = Math.random() * Math.PI * 2;
      const spd = scale * (0.14 + Math.random() * 0.42);
      particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - scale * 0.06,
        life: 0,
        maxLife: 0.72 + Math.random() * 0.65,
        size: scale * (0.07 + Math.random() * 0.09),
        color: d % 2 === 0 ? '#a8a29e' : '#d6d3d1',
        drag: 0.92,
        gravity: -14,
        kind: 'dust',
        angle: Math.random() * Math.PI * 2,
        spin: 0,
        delay,
      });
    }
  }

  if (opts.rubble) {
    for (let b = 0; b < 16; b++) {
      const a = Math.random() * Math.PI * 2;
      const spd = scale * (0.35 + Math.random() * 0.9);
      particles.push({
        x,
        y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - scale * 0.45,
        life: 0,
        maxLife: 0.68 + Math.random() * 0.5,
        size: 4 + Math.random() * 6,
        color: b % 2 === 0 ? '#57534e' : '#78716c',
        drag: 0.96,
        gravity: 320,
        kind: 'rubble',
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 16,
        delay,
      });
    }
  }
}

/**
 * Character-accurate, additive Canvas 2D VFX engine layered directly onto the chessboard.
 * Every hero & cosmic entity triggers its own bespoke visual signature, and dust/smoke
 * is strictly reserved for Thanos's ash snap and physical ground-shattering slams.
 */
export const AbilityCanvasVfx: React.FC<AbilityCanvasVfxProps> = ({
  abilityEvent,
  cosmicEvent,
  flipped,
  mapTheme,
  boardRef,
  rotated90 = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowSpriteRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const activeEvent = cosmicEvent ?? abilityEvent;
    if (!activeEvent) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!glowSpriteRef.current) {
      glowSpriteRef.current = createGlowSprite();
    }
    const sprite = glowSpriteRef.current;

    const cssW = Math.max(1, window.innerWidth);
    const cssH = Math.max(1, window.innerHeight);
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bRect = boardRef?.current?.getBoundingClientRect() ?? {
      left: cssW * 0.15,
      top: cssH * 0.1,
      width: Math.min(cssW, cssH) * 0.8,
      height: Math.min(cssW, cssH) * 0.8,
    };
    const boardScale = Math.min(bRect.width, bRect.height);
    const isSpace = mapTheme === 'space';
    const charId = abilityEvent?.characterId ?? '';

    const toPx = (coord: SquareCoord): Pt => {
      const n = squareToNorm(coord, flipped);
      if (rotated90) {
        return {
          x: bRect.left + (1 - n.y) * bRect.width,
          y: bRect.top + n.x * bRect.height,
        };
      }
      return { x: bRect.left + n.x * bRect.width, y: bRect.top + n.y * bRect.height };
    };

    const particles: Particle[] = [];
    const durationSec = cosmicEvent
      ? Math.max(2.6, cosmicEvent.entity.durationMs / 1000)
      : Math.max(1.85, (abilityEvent?.vfx.durationMs ?? 2050) / 1000);

    const primary = cosmicEvent
      ? cosmicEvent.entity.primary
      : abilityEvent?.vfx.primary ?? '#38bdf8';
    const secondary = cosmicEvent
      ? cosmicEvent.entity.secondary
      : abilityEvent?.vfx.secondary ?? '#ffffff';

    const actorPx = cosmicEvent?.actorCoord
      ? toPx(cosmicEvent.actorCoord)
      : abilityEvent
      ? toPx(abilityEvent.actorSquare)
      : { x: cssW * 0.5, y: cssH * 0.5 };

    const targetCoord = cosmicEvent
      ? cosmicEvent.pulledToCoord ?? cosmicEvent.targetCoord
      : abilityEvent?.targetSquare ??
        abilityEvent?.removedSquares[0]?.coord ??
        abilityEvent?.movedPieces[0]?.to ??
        abilityEvent?.destinationSquare ??
        abilityEvent?.actorSquare;

    const targetPx = targetCoord ? toPx(targetCoord) : actorPx;
    const rawTargetPx = cosmicEvent ? toPx(cosmicEvent.targetCoord) : targetPx;
    const destPx = abilityEvent?.destinationSquare
      ? toPx(abilityEvent.destinationSquare)
      : null;
    const burstTarget = destPx ?? targetPx;

    const chargeOrigin = cosmicEvent ? (cosmicEvent.actorCoord ? actorPx : targetPx) : actorPx;

    const impactTime = cosmicEvent
      ? cosmicEvent.entityId === 'galactus'
        ? 0.42
        : cosmicEvent.entityId === 'thanos-snap'
        ? 0.72
        : cosmicEvent.entityId === 'god-doom-reality-rip'
        ? 0.72
        : cosmicEvent.entityId === 'god-emperor-doom'
        ? 0.52
        : cosmicEvent.entityId === 'infinity-ultron-cosmic'
        ? 0.48
        : 0.34
      : Math.min(0.28, durationSec * 0.14);

    // Anticipation converging energy motes into caster
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2;
      const dist = boardScale * (0.12 + Math.random() * 0.14);
      const sx = chargeOrigin.x + Math.cos(a) * dist;
      const sy = chargeOrigin.y + Math.sin(a) * dist;
      particles.push({
        x: sx,
        y: sy,
        vx: (chargeOrigin.x - sx) * 4.6,
        vy: (chargeOrigin.y - sy) * 4.6,
        life: 0,
        maxLife: 0.22 + Math.random() * 0.1,
        size: 2.6 + Math.random() * 3,
        color: i % 2 === 0 ? primary : '#ffffff',
        drag: 1,
        gravity: 0,
        kind: 'glow',
        angle: a,
        spin: 0,
        delay: Math.random() * 0.06,
      });
    }

    // ===== Seed Character-Accurate Bursts (NO blanket dust!) =====
    if (cosmicEvent) {
      if (cosmicEvent.entityId === 'thanos-snap') {
        // Snap flare + ONLY Thanos's target turns into ash flakes drifting by wind or zero-G!
        spawnBurst(particles, targetPx.x, targetPx.y, '#facc15', '#c084fc', boardScale * 0.48, 34, impactTime, {
          gravity: 0,
          stars: true,
          rings: 2,
        });
        for (let i = 0; i < 110; i++) {
          particles.push({
            x: targetPx.x + (Math.random() - 0.5) * boardScale * 0.085,
            y: targetPx.y + (Math.random() - 0.5) * boardScale * 0.085,
            vx: isSpace ? (Math.random() - 0.5) * 46 : 55 + Math.random() * 165,
            vy: isSpace ? -28 - Math.random() * 62 : -22 + (Math.random() - 0.5) * 32,
            life: 0,
            maxLife: 1.15 + Math.random() * 1.1,
            size: 2 + Math.random() * 4.2,
            color: i % 6 === 0 ? '#facc15' : i % 3 === 0 ? '#57534e' : '#a8a29e',
            drag: 0.99,
            gravity: isSpace ? -10 : 12,
            kind: 'ash',
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 8,
            delay: impactTime + Math.random() * 0.36,
          });
        }
      } else if (cosmicEvent.entityId === 'infinity-ultron-cosmic') {
        // Crisp 6-stone rainbow prism supernova (ZERO dust!)
        const stones = ['#facc15', '#38bdf8', '#a855f7', '#ef4444', '#22c55e', '#f97316'];
        stones.forEach((sc, idx) => {
          spawnBurst(particles, actorPx.x, actorPx.y, sc, '#ffffff', boardScale * 0.85, 16, impactTime + idx * 0.015, {
            gravity: 0,
            stars: true,
            rings: idx === 0 ? 3 : 1,
          });
        });
        spawnBurst(particles, targetPx.x, targetPx.y, '#ef4444', '#facc15', boardScale * 0.62, 42, impactTime + 0.05, {
          gravity: 40,
          stars: true,
        });
      } else if (cosmicEvent.entityId === 'god-doom-reality-rip') {
        // Pure luminous emerald-white reality shatter (ZERO dust, zero burn!)
        spawnBurst(particles, rawTargetPx.x, rawTargetPx.y, '#6ee7b7', '#ffffff', boardScale * 0.42, 30, 0.25, {
          gravity: 0,
          runes: true,
        });
        spawnBurst(particles, targetPx.x, targetPx.y, '#ffffff', '#34d399', boardScale * 0.64, 62, impactTime, {
          gravity: 60,
          stars: true,
          rings: 3,
        });
      } else if (cosmicEvent.entityId === 'god-emperor-doom') {
        // Radiant Beyonder prism burst (NO grey smoke!)
        spawnBurst(particles, targetPx.x, targetPx.y, '#6ee7b7', '#ffffff', boardScale * 0.78, 76, impactTime, {
          gravity: 20,
          stars: true,
          runes: true,
          rings: 3,
        });
      } else if (cosmicEvent.entityId === 'galactus') {
        // Planet-devourer physical slam -> YES crater dust & flying purple-lit rock rubble!
        spawnBurst(particles, targetPx.x, targetPx.y, '#a855f7', '#f3e8ff', boardScale * 0.92, 74, impactTime, {
          gravity: isSpace ? -18 : 160,
          dust: !isSpace,
          rubble: true,
          rings: 3,
        });
      } else if (cosmicEvent.entityId === 'shalla-bal') {
        // Pure liquid-chrome cosmic sparkle trail (ZERO dust!)
        spawnBurst(particles, targetPx.x, targetPx.y, '#e2e8f0', '#38bdf8', boardScale * 0.62, 48, impactTime, {
          gravity: 0,
          stars: true,
          rings: 2,
        });
      } else {
        // Loki God of Stories — emerald/gold timeline motes & runes (ZERO dust!)
        spawnBurst(particles, targetPx.x, targetPx.y, '#22c55e', '#facc15', boardScale * 0.64, 52, impactTime, {
          gravity: -15,
          runes: true,
          stars: true,
          rings: 2,
        });
      }
      // Pushed pieces get luminous comet spark trails
      (cosmicEvent.pushedPieces ?? []).forEach((mp) => {
        const fp = toPx(mp.from);
        const tp = toPx(mp.to);
        for (let k = 0; k < 10; k++) {
          const frac = k / 10;
          particles.push({
            x: fp.x + (tp.x - fp.x) * frac,
            y: fp.y + (tp.y - fp.y) * frac,
            vx: (tp.x - fp.x) * 0.8 + (Math.random() - 0.5) * 35,
            vy: (tp.y - fp.y) * 0.8 + (Math.random() - 0.5) * 35,
            life: 0,
            maxLife: 0.42 + Math.random() * 0.25,
            size: 3 + Math.random() * 2.5,
            color: k % 2 === 0 ? '#facc15' : '#38bdf8',
            drag: 0.92,
            gravity: 0,
            kind: 'ember',
            angle: 0,
            spin: 0,
            delay: impactTime + 0.05 + frac * 0.14,
          });
        }
      });
    } else if (abilityEvent) {
      const arkMeta = ARK_META[charId];
      const arkArch = arkMeta?.archetype;
      const isPhysicalDust =
        PHYSICAL_DUST_IDS.has(charId) ||
        arkArch === 'titan-meteor' ||
        arkArch === 'seismic-stomp';
      const isFire = FIRE_IDS.has(charId) || arkArch === 'dragonfire' || charId === 'ark-phoenix';
      const isPhoenix = charId === 'jean-grey' || charId === 'ark-phoenix' || charId === 'chaos-mothra';
      const isCrows = charId === 'anime-itachi' || charId === 'chaos-odin-gow';
      const isWater =
        charId === 'namor' ||
        arkMeta?.anatomy === 'ocean-leviathan' ||
        arkMeta?.anatomy === 'squid';
      const isCards = charId === 'gambit';
      const isStars =
        charId === 'america-chavez' ||
        charId === 'captain-marvel' ||
        charId === 'monica-rambeau' ||
        charId === 'sentry' ||
        charId === 'thanos' ||
        charId === 'infinity-ultron' ||
        charId === 'god-emperor-doom' ||
        arkArch === 'healer-sanctuary' ||
        arkArch === 'carrier-transport';
      const isRunes =
        MANDALA_IDS.has(charId) ||
        charId === 'scarlet-witch' ||
        charId === 'dr-doom' ||
        charId === 'loki-normal' ||
        arkArch === 'fortress-bastion' ||
        arkArch === 'torpor-control';

      spawnBurst(
        particles,
        burstTarget.x,
        burstTarget.y,
        primary,
        secondary,
        boardScale * (abilityEvent.vfx.shake || isPhysicalDust ? 0.66 : 0.46),
        isPhysicalDust ? 58 : isCrows ? 42 : isPhoenix ? 54 : 44,
        impactTime,
        {
          gravity: isFire ? -45 : isWater ? 240 : isPhysicalDust ? 155 : isSpace ? -12 : 70,
          dust: isPhysicalDust && !isSpace,
          rubble: isPhysicalDust,
          feathers: isPhoenix,
          crows: isCrows,
          water: isWater,
          cards: isCards,
          stars: isStars,
          runes: isRunes,
          rings: isPhysicalDust ? 3 : 2,
        }
      );

      // Clean extra spark pops on every removed enemy square (NO extra dust!)
      abilityEvent.removedSquares.forEach((rem) => {
        const rp = toPx(rem.coord);
        if (Math.hypot(rp.x - burstTarget.x, rp.y - burstTarget.y) > boardScale * 0.05) {
          spawnBurst(particles, rp.x, rp.y, primary, '#ffffff', boardScale * 0.44, 24, impactTime + 0.05, {
            gravity: isFire ? -40 : 60,
            stars: isStars,
            runes: isRunes,
            rings: 1,
          });
        }
      });

      // Comet wake trails following moved/pushed/swapped pieces
      abilityEvent.movedPieces.forEach((mp) => {
        const fp = toPx(mp.from);
        const tp = toPx(mp.to);
        for (let k = 0; k < 12; k++) {
          const frac = k / 12;
          particles.push({
            x: fp.x + (tp.x - fp.x) * frac,
            y: fp.y + (tp.y - fp.y) * frac,
            vx: (tp.x - fp.x) * 0.7 + (Math.random() - 0.5) * 28,
            vy: (tp.y - fp.y) * 0.7 + (Math.random() - 0.5) * 28,
            life: 0,
            maxLife: 0.38 + Math.random() * 0.24,
            size: 2.4 + Math.random() * 3,
            color: k % 2 === 0 ? primary : secondary,
            drag: 0.9,
            gravity: 0,
            kind: 'glow',
            angle: 0,
            spin: 0,
            delay: 0.08 + frac * 0.2,
          });
        }
      });

      // Revival golden upward embers (NO dust!)
      abilityEvent.revivedSquares.forEach((rev) => {
        const rp = toPx(rev.coord);
        for (let k = 0; k < 24; k++) {
          particles.push({
            x: rp.x + (Math.random() - 0.5) * boardScale * 0.12,
            y: rp.y + (Math.random() - 0.5) * boardScale * 0.08,
            vx: (Math.random() - 0.5) * 24,
            vy: -45 - Math.random() * 105,
            life: 0,
            maxLife: 0.65 + Math.random() * 0.4,
            size: 2.5 + Math.random() * 3.8,
            color: k % 3 === 0 ? '#ffffff' : primary,
            drag: 0.96,
            gravity: -28,
            kind: isPhoenix ? 'feather' : 'ember',
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 4,
            delay: 0.16 + Math.random() * 0.32,
          });
        }
      });
    }

    const eventSeed = activeEvent.id * 97 + 13;
    const isHeavyEvent = Boolean(cosmicEvent || abilityEvent?.vfx.shake);
    const hasDist = Math.hypot(burstTarget.x - actorPx.x, burstTarget.y - actorPx.y) > boardScale * 0.04;
    const hitAngle = Math.atan2(burstTarget.y - actorPx.y, burstTarget.x - actorPx.x);

    let rafId = 0;
    const startTs = performance.now();
    let lastTs = startTs;

    const frame = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
      lastTs = now;
      const elapsed = (now - startTs) / 1000;
      const normT = elapsed / durationSec;

      ctx.clearRect(0, 0, cssW, cssH);
      ctx.globalCompositeOperation = 'lighter';

      // ===== 1. Converging Comic Speed-Lines on Heavy Impact =====
      if (isHeavyEvent) {
        const linePeak = Math.exp(-Math.pow((elapsed - impactTime) / 0.15, 2));
        if (linePeak > 0.06) {
          drawAnimeSpeedLines(
            ctx,
            cssW,
            cssH,
            burstTarget.x,
            burstTarget.y,
            primary,
            linePeak * (cosmicEvent ? 0.5 : 0.34),
            eventSeed + Math.floor(elapsed * 18) * 11,
            cosmicEvent ? 52 : 34
          );
        }
      }

      // ===== 2. Character-Accurate Signature Canvas Layer (Fast Strike + Clear Hold!) =====
      if (abilityEvent && !cosmicEvent) {
        // Subtle full-screen atmospheric tint wash on impact so abilities fill the entire viewport
        const screenFlash =
          elapsed < impactTime
            ? 0
            : Math.max(0, 1 - (elapsed - impactTime) / 0.34) * 0.18;
        if (screenFlash > 0.005) {
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          ctx.fillStyle = primary;
          ctx.globalAlpha = screenFlash;
          ctx.fillRect(0, 0, cssW, cssH);
          ctx.restore();
        }

        const fadeOutStart = durationSec * 0.68;
        const beamAlpha =
          elapsed < 0.04
            ? 0
            : elapsed < fadeOutStart
            ? Math.min(1, (elapsed - 0.04) / 0.1)
            : Math.max(0, 1 - (elapsed - fadeOutStart) / Math.max(0.28, durationSec - fadeOutStart));
        const actionProg = Math.min(1, Math.max(0, (elapsed - 0.04) / 0.24));
        const bp = BEAM_PROFILE[charId];

        if (CHAIN_BLADE_IDS.has(charId)) {
          const linkSize = Math.max(7.5, boardScale * 0.017);
          const whipProg = Math.min(1, Math.max(0, (elapsed - 0.04) / 0.22));
          if (charId === 'chaos-kratos-gow3') {
            // Two fiery Blades of Chaos swinging out on real interlocking steel chains!
            drawInterlockingChain(ctx, actorPx, burstTarget, boardScale * 0.18, whipProg, elapsed, beamAlpha, linkSize, 'fire', 'chaos-blade', false);
            drawInterlockingChain(ctx, actorPx, burstTarget, -boardScale * 0.18, whipProg, elapsed + 0.4, beamAlpha, linkSize, 'fire', 'chaos-blade', false);
            // Blazing X cross-slash on chain impact!
            if (elapsed > impactTime * 0.6) {
              const xProg = Math.min(1, (elapsed - impactTime * 0.6) / 0.26);
              drawSlashArc(ctx, burstTarget.x, burstTarget.y, boardScale * 0.15, -0.78, Math.PI * 0.9, '#f97316', '#fef08a', xProg, beamAlpha * 0.92, 0.85);
              drawSlashArc(ctx, burstTarget.x, burstTarget.y, boardScale * 0.15, 0.78, -Math.PI * 0.9, '#dc2626', '#ffffff', xProg, beamAlpha * 0.92, 0.85);
            }
          } else if (charId === 'chaos-kratos-ragnarok') {
            // Leviathan Frost Axe + fiery Blade of Chaos crossing on real interlocking chains!
            drawInterlockingChain(ctx, actorPx, burstTarget, boardScale * 0.16, whipProg, elapsed, beamAlpha, linkSize, 'frost', 'leviathan', whipProg < 0.95);
            drawInterlockingChain(ctx, actorPx, burstTarget, -boardScale * 0.16, whipProg, elapsed + 0.35, beamAlpha, linkSize, 'fire', 'chaos-blade', false);
          } else if (charId === 'chaos-spawn') {
            // 4 thick barbed steel Hell-chains whipping in from all 4 corners of the ENTIRE SCREEN!
            const corners = [
              { x: 0, y: 0 },
              { x: cssW, y: 0 },
              { x: 0, y: cssH },
              { x: cssW, y: cssH },
            ];
            corners.forEach((c, ci) => {
              drawInterlockingChain(
                ctx,
                c,
                burstTarget,
                (ci % 2 === 0 ? 1 : -1) * boardScale * 0.14,
                Math.min(1, Math.max(0, (elapsed - ci * 0.03) / 0.24)),
                elapsed + ci * 0.5,
                beamAlpha,
                linkSize * 1.15,
                'necro',
                'none'
              );
            });
          } else {
            // Kurapika golden Judgment Chain with cross-blade dagger!
            drawInterlockingChain(ctx, actorPx, burstTarget, boardScale * 0.14, whipProg, elapsed, beamAlpha, linkSize * 0.92, 'gold', 'cross-dagger');
          }
        } else if (charId.startsWith('ark-')) {
          const arkArch = ARK_META[charId]?.archetype ?? 'apex-jaws';
          const breathFrom = hasDist
            ? actorPx
            : { x: burstTarget.x - boardScale * 0.18, y: burstTarget.y - boardScale * 0.12 };
          if (arkArch === 'titan-meteor') {
            drawElementMeteors(ctx, burstTarget, actionProg, beamAlpha, boardScale);
          } else if (arkArch === 'dragonfire' || charId === 'ark-phoenix') {
            drawElementalBreathCone(ctx, breathFrom, burstTarget, 'fire', actionProg, elapsed, beamAlpha, boardScale);
          } else if (arkArch === 'frost-breath') {
            drawElementalBreathCone(ctx, breathFrom, burstTarget, 'ice', actionProg, elapsed, beamAlpha, boardScale);
          } else if (arkArch === 'venom-acid') {
            drawElementalBreathCone(ctx, breathFrom, burstTarget, 'poison', actionProg, elapsed, beamAlpha, boardScale);
          } else if (arkArch === 'lightning-storm') {
            drawLightningBolt(ctx, actorPx.x, actorPx.y, burstTarget.x, burstTarget.y, primary, '#ffffff', boardScale * 0.082, eventSeed + elapsed * 18, beamAlpha, 1.18, 4);
            drawLightningBolt(ctx, actorPx.x, actorPx.y, burstTarget.x, burstTarget.y, secondary, '#ffffff', boardScale * 0.055, eventSeed + 41 + elapsed * 16, beamAlpha * 0.8, 0.85, 2);
          } else if (arkArch === 'tek-artillery' && hasDist) {
            drawVolumetricBeam(ctx, actorPx.x, actorPx.y, burstTarget.x, burstTarget.y, primary, secondary, '#ffffff', actionProg, beamAlpha, elapsed, boardScale * 0.072, true);
          } else if (arkArch === 'grapple-snare' && hasDist) {
            const linkSize = Math.max(7.2, boardScale * 0.015);
            drawInterlockingChain(ctx, actorPx, burstTarget, boardScale * 0.14, Math.min(1, Math.max(0, (elapsed - 0.04) / 0.22)), elapsed, beamAlpha, linkSize, 'necro', 'none', false);
          } else if (arkArch === 'stealth-pounce') {
            drawSlashArc(ctx, burstTarget.x, burstTarget.y, boardScale * 0.16, hitAngle - 0.65, Math.PI * 0.9, primary, '#ffffff', actionProg, beamAlpha * 0.92, 0.85);
            drawSlashArc(ctx, burstTarget.x, burstTarget.y, boardScale * 0.15, hitAngle + 0.65, -Math.PI * 0.9, secondary, '#ffffff', actionProg, beamAlpha * 0.88, 0.8);
          } else if (arkArch === 'healer-sanctuary') {
            drawMandala(ctx, burstTarget.x, burstTarget.y, boardScale * 0.145, primary, '#fef08a', elapsed, beamAlpha * 0.92, 'star');
            if (hasDist) {
              drawMandala(ctx, actorPx.x, actorPx.y, boardScale * 0.09, secondary, '#ffffff', -elapsed, beamAlpha * 0.72, 'star');
              drawTendrils(ctx, actorPx.x, actorPx.y, burstTarget.x, burstTarget.y, primary, '#fef08a', elapsed, beamAlpha * 0.85, 3, false);
            }
          } else if (arkArch === 'carrier-transport') {
            drawMandala(ctx, burstTarget.x, burstTarget.y, boardScale * 0.135, primary, '#e0f2fe', elapsed * 1.4, beamAlpha * 0.9, 'star');
            if (hasDist) {
              drawSlashArc(ctx, burstTarget.x, burstTarget.y, boardScale * 0.15, hitAngle - 0.5, Math.PI * 0.85, primary, '#ffffff', actionProg, beamAlpha * 0.82, 0.78);
            }
          } else if (arkArch === 'fortress-bastion') {
            drawMandala(ctx, burstTarget.x, burstTarget.y, boardScale * 0.15, primary, secondary, elapsed * 0.9, beamAlpha * 0.94, 'eldritch');
            if (hasDist) {
              drawMandala(ctx, actorPx.x, actorPx.y, boardScale * 0.1, secondary, '#fef08a', -elapsed, beamAlpha * 0.74, 'eldritch');
            }
          } else if (arkArch === 'torpor-control') {
            drawMandala(ctx, burstTarget.x, burstTarget.y, boardScale * 0.135, primary, secondary, elapsed * 1.2, beamAlpha * 0.9, 'rinnegan');
            if (hasDist) {
              drawTendrils(ctx, actorPx.x, actorPx.y, burstTarget.x, burstTarget.y, primary, secondary, elapsed, beamAlpha * 0.88, 4, false);
            }
          } else {
            // apex-jaws / seismic-stomp / pack-roar
            drawChompingJaws(ctx, burstTarget, actionProg, beamAlpha, boardScale, primary, secondary);
            if (hasDist) {
              drawSlashArc(ctx, burstTarget.x, burstTarget.y, boardScale * 0.12, hitAngle, Math.PI * 0.75, primary, '#fef3c7', actionProg, beamAlpha * 0.7, 0.7);
            }
          }
        } else if (FIRE_BREATH_IDS.has(charId)) {
          const breathFrom = hasDist ? actorPx : { x: burstTarget.x - boardScale * 0.18, y: burstTarget.y - boardScale * 0.12 };
          drawElementalBreathCone(ctx, breathFrom, burstTarget, 'fire', actionProg, elapsed, beamAlpha, boardScale);
        } else if (charId === 'chaos-homelander' && hasDist) {
          drawTwinEyeLasers(ctx, actorPx, burstTarget, actionProg, elapsed, beamAlpha, boardScale);
        } else if (charId === 'chaos-king-ghidorah') {
          const heads = [
            { x: actorPx.x - boardScale * 0.09, y: actorPx.y - boardScale * 0.05 },
            { x: actorPx.x, y: actorPx.y - boardScale * 0.1 },
            { x: actorPx.x + boardScale * 0.09, y: actorPx.y - boardScale * 0.05 },
          ];
          heads.forEach((hd, hi) => {
            drawLightningBolt(ctx, hd.x, hd.y, burstTarget.x, burstTarget.y, '#facc15', '#ffffff', boardScale * 0.068, eventSeed + hi * 37 + elapsed * 18, beamAlpha, 1.15, 3);
          });
        } else if (DINO_JAW_IDS.has(charId)) {
          drawChompingJaws(ctx, burstTarget, actionProg, beamAlpha, boardScale, primary, secondary);
          if (hasDist) {
            drawSlashArc(ctx, burstTarget.x, burstTarget.y, boardScale * 0.12, hitAngle, Math.PI * 0.75, primary, '#fef3c7', actionProg, beamAlpha * 0.7, 0.7);
          }
        } else if (charId === 'chaos-grim-reaper') {
          drawReaperScythe(ctx, burstTarget, actionProg, beamAlpha, boardScale);
        } else if (charId === 'chaos-hydra') {
          const hydraFrom = hasDist ? actorPx : { x: cssW * 0.14, y: cssH * 0.5 };
          drawHydraHeads(ctx, hydraFrom, burstTarget, actionProg, elapsed, beamAlpha, boardScale);
        } else if (charId === 'chaos-the-qu' && hasDist) {
          drawDnaHelixBeam(ctx, actorPx, burstTarget, actionProg, elapsed, beamAlpha, boardScale);
        } else if (charId === 'chaos-sonic' && hasDist) {
          drawSonicRings(ctx, actorPx, burstTarget, actionProg, elapsed, beamAlpha, boardScale);
        } else if (LIGHTSABER_IDS.has(charId)) {
          const saberColor =
            charId === 'chaos-mace-windu'
              ? '#a855f7'
              : charId === 'chaos-yoda' || charId === 'chaos-luke-skywalker'
              ? '#22c55e'
              : charId === 'chaos-ahsoka'
              ? '#e2e8f0'
              : charId === 'chaos-darth-vader' || charId === 'chaos-darth-maul' || charId === 'chaos-kylo-ren'
              ? '#ef4444'
              : '#38bdf8';
          drawLightsaberSwing(ctx, burstTarget, actionProg, elapsed, beamAlpha, boardScale, saberColor, charId === 'chaos-darth-maul' || charId === 'chaos-ahsoka');
          if (charId === 'chaos-darth-vader' || charId === 'chaos-kylo-ren') {
            drawMandala(ctx, burstTarget.x, burstTarget.y, boardScale * (0.14 - Math.min(0.06, actionProg * 0.06)), '#dc2626', '#fca5a5', elapsed, beamAlpha * 0.8, 'rinnegan');
          }
        } else if (charId === 'anime-krillin' && hasDist) {
          drawDestructoDisc(ctx, actorPx, burstTarget, actionProg, elapsed, beamAlpha, boardScale);
        } else if (charId === 'gambit' && hasDist) {
          drawThrownCards(ctx, actorPx, burstTarget, actionProg, elapsed, beamAlpha, boardScale);
        } else if ((charId === 'captain-america' || charId === 'red-guardian' || charId === 'us-agent') && hasDist) {
          drawShieldThrow(ctx, actorPx, burstTarget, actionProg, elapsed, beamAlpha, boardScale, charId === 'red-guardian');
        } else if (ARROW_IDS.has(charId) && hasDist) {
          drawFletchedArrow(ctx, actorPx, burstTarget, actionProg, beamAlpha, primary, boardScale);
        } else if (bp && hasDist) {
          // Godzilla blue dorsal spine charge pulse right before releasing atomic breath!
          if (charId === 'chaos-godzilla') {
            const chargeGlow = Math.max(0.2, Math.sin(elapsed * 14) * 0.3 + 0.7) * beamAlpha;
            ctx.save();
            ctx.globalAlpha = chargeGlow * 0.75;
            const gSize = boardScale * 0.34;
            ctx.drawImage(sprite, actorPx.x - gSize * 0.5, actorPx.y - gSize * 0.5, gSize, gSize);
            ctx.restore();
          }
          drawVolumetricBeam(
            ctx,
            actorPx.x,
            actorPx.y,
            burstTarget.x,
            burstTarget.y,
            bp.outer,
            bp.mid,
            bp.core,
            actionProg,
            beamAlpha,
            elapsed,
            boardScale * bp.width,
            bp.helix,
            bp.flat
          );
        } else if (charId === 'anime-gojo') {
          // Red + Blue orbs spiraling together -> colossal Hollow Purple burst!
          const mergeT = Math.min(1, elapsed / Math.max(0.28, impactTime));
          if (mergeT < 1) {
            const orbitR = boardScale * 0.13 * (1 - mergeT);
            const oa = mergeT * Math.PI * 3.8;
            const rx = actorPx.x + Math.cos(oa) * orbitR;
            const ry = actorPx.y + Math.sin(oa) * orbitR;
            const bx = actorPx.x - Math.cos(oa) * orbitR;
            const by = actorPx.y - Math.sin(oa) * orbitR;
            ctx.save();
            ctx.globalAlpha = 0.94;
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(rx, ry, boardScale * 0.032, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath();
            ctx.arc(bx, by, boardScale * 0.032, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          } else {
            drawVolumetricBeam(
              ctx,
              actorPx.x,
              actorPx.y,
              burstTarget.x,
              burstTarget.y,
              '#581c87',
              '#c084fc',
              '#faf5ff',
              Math.min(1, (elapsed - impactTime) / 0.25),
              beamAlpha,
              elapsed,
              boardScale * 0.11,
              true
            );
          }
        } else if (LIGHTNING_IDS.has(charId)) {
          const isSkyStrike = charId === 'thor' || charId === 'storm' || charId === 'odin';
          const strikeFrom = isSkyStrike ? { x: burstTarget.x + (Math.random() - 0.5) * 6, y: 0 } : actorPx;
          drawLightningBolt(
            ctx,
            strikeFrom.x,
            strikeFrom.y,
            burstTarget.x,
            burstTarget.y,
            primary,
            '#ffffff',
            boardScale * 0.085,
            eventSeed + elapsed * 18,
            beamAlpha,
            1.15,
            charId === 'chaos-darth-sidious' ? 5 : 3
          );
          if (charId === 'chaos-darth-sidious' || charId === 'storm' || charId === 'thor') {
            drawLightningBolt(
              ctx,
              actorPx.x,
              actorPx.y,
              burstTarget.x,
              burstTarget.y,
              secondary,
              '#ffffff',
              boardScale * 0.06,
              eventSeed + 71 + elapsed * 16,
              beamAlpha * 0.82,
              0.82,
              3
            );
          }
        } else if (SLASH_CHOREO_IDS.has(charId)) {
          const sp = Math.max(0, Math.min(1, (elapsed - 0.04) / 0.24));
          const sa = beamAlpha;
          if (sa > 0.01) {
            if (charId === 'wolverine' || charId === 'black-panther') {
              for (const offset of [-12, 0, 12]) {
                const ox = -Math.sin(hitAngle) * offset;
                const oy = Math.cos(hitAngle) * offset;
                drawSlashArc(ctx, burstTarget.x + ox, burstTarget.y + oy, boardScale * 0.115, hitAngle, Math.PI * 0.88, primary, '#ffffff', sp, sa, 0.7);
              }
            } else if (charId === 'anime-sukuna') {
              for (const ang of [-0.7, 0.7, 0.1, 1.5]) {
                drawSlashArc(ctx, burstTarget.x, burstTarget.y, boardScale * 0.125, ang, Math.PI * 0.96, '#ef4444', '#ffffff', sp, sa, 0.72);
              }
            } else {
              drawSlashArc(ctx, burstTarget.x, burstTarget.y, boardScale * 0.13, hitAngle - 0.35, Math.PI * 1.15, primary, '#ffffff', sp, sa, 1.05);
              drawSlashArc(ctx, burstTarget.x, burstTarget.y, boardScale * 0.11, hitAngle + 1.25, -Math.PI * 1.0, secondary, '#ffffff', Math.max(0, sp - 0.08), sa * 0.9, 0.88);
            }
          }
        } else if (MANDALA_IDS.has(charId)) {
          const variant =
            charId === 'anime-frieren'
              ? 'star'
              : charId === 'anime-pain' || charId === 'anime-sasuke' || charId === 'anime-kakashi'
              ? 'rinnegan'
              : 'eldritch';
          drawMandala(ctx, actorPx.x, actorPx.y, boardScale * 0.165, primary, secondary, elapsed, beamAlpha * 0.92, variant);
          if (hasDist) {
            drawMandala(ctx, burstTarget.x, burstTarget.y, boardScale * 0.115, secondary, '#ffffff', -elapsed * 1.1, beamAlpha * 0.78, variant);
          }
        } else if (WEB_TENDRIL_IDS.has(charId) && hasDist) {
          drawTendrils(
            ctx,
            actorPx.x,
            actorPx.y,
            burstTarget.x,
            burstTarget.y,
            charId === 'spider-man' ? '#e2e8f0' : primary,
            charId === 'spider-man' ? '#ffffff' : secondary,
            elapsed,
            beamAlpha,
            charId === 'spider-man' ? 3 : 4,
            charId === 'spider-man'
          );
        } else if (PHYSICAL_DUST_IDS.has(charId)) {
          const ca = beamAlpha;
          if (elapsed >= impactTime - 0.04 && ca > 0.02) {
            drawCrackWeb(ctx, burstTarget.x, burstTarget.y, boardScale * 0.24, primary, '#fef9c3', ca, eventSeed, 8);
          }
        } else if (SPEEDSTER_IDS.has(charId) && hasDist) {
          if (beamAlpha > 0.04) {
            ctx.save();
            ctx.lineCap = 'round';
            const dx = burstTarget.x - actorPx.x;
            const dy = burstTarget.y - actorPx.y;
            const len = Math.hypot(dx, dy) || 1;
            const nx = -dy / len;
            const ny = dx / len;
            for (const off of [-14, -7, 0, 7, 14]) {
              ctx.globalAlpha = beamAlpha * (off === 0 ? 0.95 : 0.65);
              ctx.strokeStyle = off === 0 ? '#ffffff' : primary;
              ctx.lineWidth = off === 0 ? 4.4 : 2.2;
              ctx.beginPath();
              ctx.moveTo(actorPx.x + nx * off, actorPx.y + ny * off);
              ctx.lineTo(burstTarget.x + nx * off * 0.4, burstTarget.y + ny * off * 0.4);
              ctx.stroke();
            }
            ctx.restore();
          }
        } else if (SHIELD_IDS.has(charId)) {
          drawMandala(ctx, actorPx.x, actorPx.y, boardScale * (0.1 + Math.min(0.12, elapsed * 0.08)), primary, secondary, elapsed * 0.7, beamAlpha * 0.88, 'star');
        } else if (abilityEvent.vfx.kind === 'beam' && hasDist) {
          drawVolumetricBeam(ctx, actorPx.x, actorPx.y, burstTarget.x, burstTarget.y, primary, secondary, '#ffffff', actionProg, beamAlpha, elapsed, boardScale * 0.055, true);
        }
      }

      // ===== 3. Bespoke Cosmic Entity Canvas Choreography =====
      if (cosmicEvent) {
        if (cosmicEvent.entityId === 'god-emperor-doom' && hasDist) {
          const ba =
            Math.max(0, Math.min(1, (elapsed - 0.25) / 0.12)) *
            Math.max(0, 1 - Math.max(0, elapsed - 1.48) / 0.45);
          drawVolumetricBeam(
            ctx,
            actorPx.x,
            actorPx.y,
            targetPx.x,
            targetPx.y,
            '#10b981',
            '#a7f3d0',
            '#ffffff',
            Math.min(1, Math.max(0, (elapsed - 0.25) / 0.26)),
            ba,
            elapsed,
            boardScale * 0.105,
            true
          );
        } else if (cosmicEvent.entityId === 'god-doom-reality-rip' && hasDist) {
          const ta =
            Math.max(0, Math.min(1, (elapsed - 0.15) / 0.2)) *
            Math.max(0, 1 - Math.max(0, elapsed - 1.3) / 0.4);
          drawLightningBolt(ctx, actorPx.x, actorPx.y, rawTargetPx.x, rawTargetPx.y, '#34d399', '#ffffff', boardScale * 0.075, eventSeed + elapsed * 18, ta, 1.15);
          if (elapsed >= impactTime - 0.06) {
            drawCrackWeb(ctx, targetPx.x, targetPx.y, boardScale * 0.2, '#34d399', '#ffffff', Math.max(0, 1 - (elapsed - impactTime) / 0.75), eventSeed, 6);
          }
        } else if (cosmicEvent.entityId === 'loki-god-of-stories') {
          const la = Math.exp(-Math.pow((elapsed - impactTime) / 0.44, 2));
          if (la > 0.04) {
            drawTendrils(ctx, cssW * 0.08, cssH * 0.16, targetPx.x, targetPx.y, '#22c55e', '#facc15', elapsed, la, 3);
            drawTendrils(ctx, cssW * 0.92, cssH * 0.2, targetPx.x, targetPx.y, '#facc15', '#ffffff', elapsed + 1.2, la * 0.85, 2);
          }
        } else if (cosmicEvent.entityId === 'shalla-bal') {
          // Sleek liquid-chrome hyperspace comet wake slicing across the target rank
          const sa =
            Math.max(0, Math.min(1, (elapsed - 0.12) / 0.22)) *
            Math.max(0, 1 - Math.max(0, elapsed - 1.35) / 0.65);
          if (sa > 0.02) {
            drawVolumetricBeam(
              ctx,
              cssW * 1.06,
              targetPx.y,
              -cssW * 0.06,
              targetPx.y,
              '#0284c7',
              '#bae6fd',
              '#ffffff',
              Math.min(1, (elapsed - 0.1) / 0.52),
              sa,
              elapsed,
              boardScale * 0.055,
              false,
              true
            );
          }
        } else if (cosmicEvent.entityId === 'galactus' && elapsed >= impactTime - 0.03) {
          const ga = Math.exp(-Math.pow((elapsed - impactTime) / 0.45, 2));
          drawCrackWeb(ctx, targetPx.x, targetPx.y, boardScale * 0.26, '#a855f7', '#f3e8ff', ga, eventSeed, 9);
          for (let b = 0; b < 4; b++) {
            const ba = (b / 4) * Math.PI * 2 + 0.45;
            drawLightningBolt(
              ctx,
              targetPx.x,
              targetPx.y,
              targetPx.x + Math.cos(ba) * boardScale * 0.3,
              targetPx.y + Math.sin(ba) * boardScale * 0.3,
              '#a855f7',
              '#f3e8ff',
              boardScale * 0.05,
              eventSeed + b * 23 + elapsed * 18,
              ga,
              0.92
            );
          }
        }
      }

      // ===== 4. Crisp Anamorphic Impact Flare =====
      const flareEnv = Math.exp(-Math.pow((elapsed - impactTime) / 0.14, 2));
      if (flareEnv > 0.02) {
        drawLensFlare(
          ctx,
          burstTarget.x,
          burstTarget.y,
          primary,
          boardScale * (cosmicEvent ? 0.54 : 0.38),
          flareEnv * (cosmicEvent ? 0.96 : 0.84),
          sprite
        );
      }

      // ===== 5. Render Character-Specific Particles =====
      let aliveCount = 0;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (elapsed < p.delay) {
          aliveCount++;
          continue;
        }
        p.life += dt;
        if (p.life >= p.maxLife) continue;
        aliveCount++;

        const t = p.life / p.maxLife;
        const fade = p.kind === 'dust' || p.kind === 'ash' ? Math.sin(t * Math.PI) * 0.72 : 1 - t;

        if (p.kind === 'ring') {
          const r = p.size + boardScale * 0.32 * (1 - Math.pow(1 - t, 3));
          ctx.save();
          ctx.globalAlpha = fade * 0.8;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = Math.max(1.2, (1 - t) * 6.5);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
          continue;
        }

        p.vx *= Math.pow(p.drag, dt * 60);
        p.vy = p.vy * Math.pow(p.drag, dt * 60) + p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.angle += p.spin * dt;

        if (p.kind === 'spark') {
          const stretch = Math.max(5, Math.hypot(p.vx, p.vy) * 0.052);
          const dir = Math.atan2(p.vy, p.vx);
          ctx.save();
          ctx.globalAlpha = fade;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.size * (0.7 + fade * 0.45);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(p.x - Math.cos(dir) * stretch, p.y - Math.sin(dir) * stretch);
          ctx.lineTo(p.x + Math.cos(dir) * stretch * 0.35, p.y + Math.sin(dir) * stretch * 0.35);
          ctx.stroke();
          ctx.restore();
        } else if (p.kind === 'crow') {
          // Crisp flapping dark crow silhouette with red eye glint (Itachi!)
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.atan2(p.vy, p.vx) * 0.25);
          ctx.globalAlpha = fade;
          ctx.fillStyle = '#09090b';
          const flap = Math.sin(elapsed * 22 + i) * p.size * 0.5;
          ctx.beginPath();
          ctx.moveTo(-p.size * 1.4, flap);
          ctx.quadraticCurveTo(-p.size * 0.5, -p.size * 0.9, 0, 0);
          ctx.quadraticCurveTo(p.size * 0.5, -p.size * 0.9, p.size * 1.4, flap);
          ctx.quadraticCurveTo(p.size * 0.4, p.size * 0.3, 0, p.size * 0.6);
          ctx.quadraticCurveTo(-p.size * 0.4, p.size * 0.3, -p.size * 1.4, flap);
          ctx.fill();
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(0, -p.size * 0.1, 1.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          ctx.globalCompositeOperation = 'lighter';
        } else if (p.kind === 'feather') {
          // Curved glowing Phoenix fire feather
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = fade;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 1.4);
          ctx.quadraticCurveTo(p.size * 0.8, 0, 0, p.size * 1.4);
          ctx.quadraticCurveTo(-p.size * 0.8, 0, 0, -p.size * 1.4);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'card') {
          // Spinning magenta glowing Ace card (Gambit!)
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = fade;
          ctx.fillStyle = '#fdf2f8';
          ctx.strokeStyle = '#ec4899';
          ctx.lineWidth = 1.8;
          ctx.fillRect(-p.size * 0.55, -p.size * 0.82, p.size * 1.1, p.size * 1.64);
          ctx.strokeRect(-p.size * 0.55, -p.size * 0.82, p.size * 1.1, p.size * 1.64);
          ctx.restore();
        } else if (p.kind === 'star') {
          // Crisp 4-point star glint
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = fade;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 1.3);
          ctx.lineTo(p.size * 0.32, -p.size * 0.32);
          ctx.lineTo(p.size * 1.3, 0);
          ctx.lineTo(p.size * 0.32, p.size * 0.32);
          ctx.lineTo(0, p.size * 1.3);
          ctx.lineTo(-p.size * 0.32, p.size * 0.32);
          ctx.lineTo(-p.size * 1.3, 0);
          ctx.lineTo(-p.size * 0.32, -p.size * 0.32);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'rune') {
          // Floating arcane diamond rune
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = fade;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1.6;
          ctx.strokeRect(-p.size * 0.65, -p.size * 0.65, p.size * 1.3, p.size * 1.3);
          ctx.restore();
        } else if (p.kind === 'water') {
          // Translucent sparkling ocean droplet (Namor!)
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(Math.atan2(p.vy, p.vx));
          ctx.globalAlpha = fade * 0.9;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 1.4, p.size * 0.72, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'shard') {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = fade * 0.95;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.58, 0);
          ctx.lineTo(0, p.size * 0.92);
          ctx.lineTo(-p.size * 0.58, 0);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'ash') {
          // Flaky irregular disintegrating ash (ONLY Thanos Snap!)
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = fade;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(-p.size, -p.size * 0.4);
          ctx.lineTo(p.size * 0.7, -p.size * 0.7);
          ctx.lineTo(p.size, p.size * 0.5);
          ctx.lineTo(-p.size * 0.5, p.size * 0.65);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
          ctx.globalCompositeOperation = 'lighter';
        } else if (p.kind === 'rubble') {
          // Chunky stone debris (ONLY physical ground-slam heroes & Galactus!)
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.globalAlpha = fade * 0.92;
          ctx.fillStyle = p.color;
          ctx.strokeStyle = '#292524';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-p.size, -p.size * 0.6);
          ctx.lineTo(p.size * 0.6, -p.size * 0.9);
          ctx.lineTo(p.size, p.size * 0.4);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.8, p.size * 0.5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.restore();
          ctx.globalCompositeOperation = 'lighter';
        } else if (p.kind === 'dust') {
          ctx.save();
          ctx.globalCompositeOperation = 'source-over';
          ctx.globalAlpha = fade * 0.48;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.85 + t * 0.7), 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          ctx.globalCompositeOperation = 'lighter';
        } else {
          const gs = p.size * (p.kind === 'glow' ? 5.0 : 4.2) * (0.7 + fade * 0.4);
          ctx.save();
          ctx.globalAlpha = fade * 0.85;
          ctx.drawImage(sprite, p.x - gs * 0.5, p.y - gs * 0.5, gs, gs);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.6, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      if (normT < 1.05 || aliveCount > 0) {
        rafId = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, cssW, cssH);
      }
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, cssW, cssH);
    };
  }, [abilityEvent?.id, cosmicEvent?.id, flipped, mapTheme, boardRef, rotated90]);

  if (!abilityEvent && !cosmicEvent) return null;

  return createPortal(
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-[72]"
      aria-hidden="true"
    />,
    document.body
  );
};
